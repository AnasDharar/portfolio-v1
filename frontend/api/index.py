import asyncio
import json
import os
import re
from datetime import datetime, timezone

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from upstash_redis import Redis

load_dotenv()

KV_URL = os.getenv("KV_REST_API_URL")
KV_TOKEN = os.getenv("KV_REST_API_TOKEN")
redis = Redis(url=KV_URL, token=KV_TOKEN) if KV_URL and KV_TOKEN else None

CP_CACHE_KEY = "cp_stats_v1"
CP_STALE_KEY = "cp_stats_last_good_v1"
CP_CACHE_TTL = 60 * 60 * 6  # 6 hours

CF_HANDLE = "anasdharar"
LC_HANDLE = "anasdharar"
CC_HANDLE = "anasdharar"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/views")
def get_views():
    if not redis:
        return {"views": "..."}

    # Only increment count if running in production (Vercel)
    if os.getenv("ENV") == "production":
        count = redis.incr("portfolio_views")
    else:
        count = redis.get("portfolio_views")
        if count is None:
            count = "..."

    return {"views": count}


def _safe_redis_get(key: str):
    if not redis:
        return None
    try:
        raw = redis.get(key)
        if not raw:
            return None
        return json.loads(raw) if isinstance(raw, str) else raw
    except Exception:
        return None


def _safe_redis_set(key: str, value: dict, ex: int | None = None):
    if not redis:
        return
    try:
        payload = json.dumps(value)
        if ex is not None:
            redis.set(key, payload, ex=ex)
        else:
            redis.set(key, payload)
    except Exception:
        pass


async def fetch_codeforces(client: httpx.AsyncClient, handle: str):
    info_req = client.get(f"https://codeforces.com/api/user.info?handles={handle}")
    rating_req = client.get(f"https://codeforces.com/api/user.rating?handle={handle}")
    status_req = client.get(f"https://codeforces.com/api/user.status?handle={handle}")
    info_res, rating_res, status_res = await asyncio.gather(info_req, rating_req, status_req)

    info_res.raise_for_status()
    rating_res.raise_for_status()
    status_res.raise_for_status()

    user = info_res.json()["result"][0]
    ratings = rating_res.json()["result"]
    submissions = status_res.json()["result"]

    solved = {
        f"{sub['problem'].get('contestId')}-{sub['problem'].get('index')}"
        for sub in submissions
        if sub.get("verdict") == "OK" and sub.get("problem")
    }
    ranks = [int(r["rank"]) for r in ratings if r.get("rank")]
    rank_label = str(user.get("rank", "")).title() or "Rated"

    return {
        "rating": int(user.get("rating", 0)),
        "maxRating": int(user.get("maxRating", user.get("rating", 0))),
        "title": rank_label,
        "solved": len(solved),
        "contests": len(ratings),
        "bestRank": min(ranks) if ranks else None,
        "history": [int(r["newRating"]) for r in ratings],
    }


async def fetch_leetcode(client: httpx.AsyncClient, handle: str):
    query = """
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        topPercentage
        badge {
          name
        }
      }
      userContestRankingHistory(username: $username) {
        attended
        rating
        ranking
      }
    }
    """
    res = await client.post(
        "https://leetcode.com/graphql",
        json={"query": query, "variables": {"username": handle}},
        headers={"User-Agent": "Mozilla/5.0"},
    )
    res.raise_for_status()
    data = res.json()["data"]

    ac_counts = {
        item["difficulty"].lower(): int(item["count"])
        for item in data["matchedUser"]["submitStatsGlobal"]["acSubmissionNum"]
    }
    contest = data["userContestRanking"] or {}
    attended = [item for item in (data["userContestRankingHistory"] or []) if item.get("attended")]
    history = [round(float(item["rating"])) for item in attended if item.get("rating") is not None]
    ranks = [int(item["ranking"]) for item in attended if item.get("ranking", 0) > 0]

    badge_name = (contest.get("badge") or {}).get("name")
    top_pct = contest.get("topPercentage")
    if badge_name and top_pct is not None:
        title = f"{badge_name} · Top {round(float(top_pct), 2)}%"
    elif top_pct is not None:
        title = f"Top {round(float(top_pct), 2)}%"
    else:
        title = "Rated"

    current_rating = round(float(contest.get("rating", 0)))
    max_rating = max(history) if history else current_rating

    return {
        "rating": current_rating,
        "maxRating": max_rating,
        "title": title,
        "solved": ac_counts.get("all", 0),
        "contests": int(contest.get("attendedContestsCount", len(attended))),
        "bestRank": min(ranks) if ranks else None,
        "history": history,
        "split": {
            "easy": ac_counts.get("easy", 0),
            "medium": ac_counts.get("medium", 0),
            "hard": ac_counts.get("hard", 0),
        },
    }


async def fetch_codechef(client: httpx.AsyncClient, handle: str):
    res = await client.get(
        f"https://www.codechef.com/users/{handle}",
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
    )
    res.raise_for_status()
    html = res.text

    rating_match = re.search(r'class="rating-number">\s*(\d+)', html)
    if not rating_match:
        raise ValueError("Unable to parse CodeChef rating")

    highest_match = re.search(r"Highest Rating\s*(\d+)", html)
    solved_match = re.search(r"Total Problems Solved:\s*(\d+)", html)
    contests_match = re.search(r"Contests\s*\((\d+)\)", html)
    div_match = re.search(r"\((Div \d)\)", html)
    stars_block = re.search(r'class="rating-star"[^>]*>(.*?)</div>', html, re.S)
    star_count = stars_block.group(1).count("&#9733;") if stars_block else 0

    history = []
    best_rank = None
    contest_count = int(contests_match.group(1)) if contests_match else 0

    all_rating_match = re.search(r"var all_rating = (\[.*?\]);", html, re.S)
    if all_rating_match:
        entries = json.loads(all_rating_match.group(1))
        history = [int(entry["rating"]) for entry in entries if entry.get("rating") is not None]
        ranks = [int(entry["rank"]) for entry in entries if str(entry.get("rank", "")).isdigit() and int(entry["rank"]) > 0]
        best_rank = min(ranks) if ranks else None
        if not contest_count:
            contest_count = len(entries)

    title_parts = []
    if star_count > 0:
        title_parts.append(f"{star_count}★")
    if div_match:
        title_parts.append(div_match.group(1))

    rating = int(rating_match.group(1))
    return {
        "rating": rating,
        "maxRating": int(highest_match.group(1)) if highest_match else (max(history) if history else rating),
        "title": " · ".join(title_parts) if title_parts else "Rated",
        "solved": int(solved_match.group(1)) if solved_match else 0,
        "contests": contest_count,
        "bestRank": best_rank,
        "history": history,
    }


@app.get("/api/cp-stats")
async def get_cp_stats():
    cached = _safe_redis_get(CP_CACHE_KEY)
    if cached and cached.get("platforms"):
        return {**cached, "cached": True}

    previous = _safe_redis_get(CP_STALE_KEY) or {}
    prev_platforms = previous.get("platforms", {})

    async with httpx.AsyncClient(timeout=12.0, follow_redirects=True) as client:
        cf_result, lc_result, cc_result = await asyncio.gather(
            fetch_codeforces(client, CF_HANDLE),
            fetch_leetcode(client, LC_HANDLE),
            fetch_codechef(client, CC_HANDLE),
            return_exceptions=True,
        )

    fetched = {
        "codeforces": cf_result if not isinstance(cf_result, Exception) else None,
        "leetcode": lc_result if not isinstance(lc_result, Exception) else None,
        "codechef": cc_result if not isinstance(cc_result, Exception) else None,
    }

    platforms = {}
    fresh_count = 0
    for key, value in fetched.items():
        if value is not None:
            platforms[key] = value
            fresh_count += 1
        elif key in prev_platforms:
            platforms[key] = prev_platforms[key]

    payload = {
        "platforms": platforms,
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "partial": fresh_count < 3,
    }

    # Cache full results for 6 hours; cache partial results briefly (15 min) so failed sources retry soon.
    if fresh_count == 3:
        _safe_redis_set(CP_CACHE_KEY, payload, ex=CP_CACHE_TTL)
        _safe_redis_set(CP_STALE_KEY, payload)
    elif fresh_count > 0:
        _safe_redis_set(CP_CACHE_KEY, payload, ex=900)
        _safe_redis_set(CP_STALE_KEY, payload)

    return {**payload, "cached": False}