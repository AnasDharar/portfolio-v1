import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const FALLBACK_PLATFORMS = [
  {
    key: 'codeforces',
    name: 'Codeforces',
    handle: 'anasdharar',
    icon: '/icons/codeforces.webp',
    url: 'https://codeforces.com/profile/anasdharar',
    rating: 1430,
    maxRating: 1437,
    title: 'Specialist',
    solved: 625,
    contests: 66,
    bestRank: 1325,
    history: [
      362, 693, 909, 1020, 1004, 1071, 1089, 1093, 1117, 1191, 1173, 1150, 1145, 1089, 1071, 1158,
      1143, 1154, 1212, 1135, 1113, 1135, 1152, 1206, 1232, 1201, 1136, 1094, 1137, 1054, 1099,
      1157, 1232, 1224, 1316, 1323, 1384, 1345, 1282, 1263, 1277, 1319, 1294, 1378, 1423, 1437,
      1379, 1344, 1265, 1312, 1277, 1236, 1286, 1250, 1295, 1293, 1357, 1319, 1307, 1367, 1361,
      1322, 1350, 1385, 1397, 1430
    ]
  },
  {
    key: 'leetcode',
    name: 'LeetCode',
    handle: 'anasdharar',
    icon: '/icons/leetcode.png',
    url: 'https://leetcode.com/u/anasdharar/',
    rating: 1904,
    maxRating: 1936,
    title: 'Knight · Top 4.65%',
    solved: 695,
    contests: 39,
    bestRank: 1080,
    history: [
      1471, 1544, 1529, 1480, 1506, 1504, 1529, 1526, 1543, 1552, 1556, 1570, 1550, 1573, 1621,
      1653, 1678, 1726, 1724, 1737, 1773, 1795, 1804, 1814, 1817, 1870, 1877, 1892, 1910, 1928,
      1921, 1936, 1936, 1927, 1913, 1883, 1887, 1896, 1904
    ]
  },
  {
    key: 'codechef',
    name: 'CodeChef',
    handle: 'anasdharar',
    icon: '/icons/codechef.webp',
    url: 'https://www.codechef.com/users/anasdharar',
    rating: 1618,
    maxRating: 1676,
    title: '3★ · Div 2',
    solved: 300,
    contests: 56,
    bestRank: 134,
    history: [
      1108, 1341, 1395, 1381, 1362, 1327, 1330, 1398, 1463, 1457, 1470, 1475, 1463, 1469, 1495,
      1517, 1544, 1557, 1581, 1619, 1623, 1600, 1624, 1611, 1611, 1584, 1579, 1613, 1625, 1640,
      1623, 1641, 1627, 1628, 1643, 1633, 1660, 1666, 1676, 1644, 1625, 1650, 1654, 1670, 1668,
      1646, 1629, 1624, 1628, 1604, 1608, 1621, 1591, 1608, 1613, 1618
    ]
  }
];

const PLATFORM_COLORS = {
  codeforces: { bar: 'bg-red-400 border-red-500', short: 'CF' },
  leetcode: { bar: 'bg-amber-500 border-amber-600', short: 'LC' },
  codechef: { bar: 'bg-[#b08968] border-[#8c6747]', short: 'CC' }
};

function mergePlatform(base, incoming) {
  if (!incoming || typeof incoming !== 'object') return base;
  return {
    ...base,
    rating: Number.isFinite(incoming.rating) && incoming.rating > 0 ? incoming.rating : base.rating,
    maxRating: Number.isFinite(incoming.maxRating) && incoming.maxRating > 0 ? incoming.maxRating : base.maxRating,
    title: typeof incoming.title === 'string' && incoming.title.trim() ? incoming.title : base.title,
    solved: Number.isFinite(incoming.solved) && incoming.solved > 0 ? incoming.solved : base.solved,
    contests: Number.isFinite(incoming.contests) && incoming.contests > 0 ? incoming.contests : base.contests,
    bestRank: Number.isFinite(incoming.bestRank) && incoming.bestRank > 0 ? incoming.bestRank : base.bestRank,
    history: Array.isArray(incoming.history) && incoming.history.length >= 2 ? incoming.history : base.history
  };
}

function RatingSparkline({ data, label }) {
  const width = 220;
  const height = 40;
  const padX = 4;
  const padY = 5;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = padX + (index / (data.length - 1)) * (width - padX * 2);
    const y = height - padY - ((value - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className='w-full h-10 my-3 overflow-visible text-[var(--subtext-color)] group-hover:text-[var(--head-color)] transition-colors duration-200'
      role='img'
      aria-label={`${label} rating progression from ${data[0]} to ${data[data.length - 1]}`}
    >
      <polyline
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        points={polyline}
      />
      <circle cx={last.x} cy={last.y} r='2.5' fill='currentColor' />
    </svg>
  );
}

export const CompetitiveProgramming = () => {
  const [platforms, setPlatforms] = useState(FALLBACK_PLATFORMS);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/cp-stats', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch CP stats');
        return res.json();
      })
      .then((data) => {
        const incoming = data?.platforms;
        if (!incoming) return;

        setPlatforms(
          FALLBACK_PLATFORMS.map((base) => mergePlatform(base, incoming[base.key]))
        );
      })
      .catch(() => {
        // Silently keep the verified fallback snapshot if the API is unavailable.
      });

    return () => controller.abort();
  }, []);

  const totalSolved = platforms.reduce((sum, p) => sum + p.solved, 0);
  const totalContests = platforms.reduce((sum, p) => sum + p.contests, 0);

  return (
    <div className='w-full font-gabarito'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target='_blank'
            rel='noopener noreferrer'
            className='group flex flex-col border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)]/40 rounded-md p-4 bg-[var(--card-bg)] transition-colors duration-200'
          >
            <div className='flex items-center justify-between gap-2'>
              <div className='flex items-center gap-2'>
                <img src={platform.icon} alt={platform.name} className='h-5 w-5 object-contain' />
                <span className='font-semibold text-sm text-[var(--head-color)]'>{platform.name}</span>
              </div>
              <ArrowUpRight
                size={15}
                className='text-[var(--subtext-color)] group-hover:text-[var(--head-color)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200'
              />
            </div>

            <div className='mt-3 flex items-baseline gap-2'>
              <span className='font-mono text-3xl font-bold text-[var(--head-color)] leading-none'>
                {platform.rating}
              </span>
              <span className='font-mono text-xs text-[var(--subtext-color)]'>
                max {platform.maxRating}
              </span>
            </div>

            <div className='text-xs text-[var(--subtext-color)] mt-1'>{platform.title}</div>

            <RatingSparkline data={platform.history} label={platform.name} />

            <div className='border-t border-[var(--border-color)] pt-3 mt-auto space-y-1.5 text-xs'>
              <div className='flex justify-between'>
                <span className='text-[var(--subtext-color)]'>Solved</span>
                <span className='font-mono font-medium text-[var(--head-color)]'>{platform.solved}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-[var(--subtext-color)]'>Contests</span>
                <span className='font-mono font-medium text-[var(--head-color)]'>{platform.contests}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-[var(--subtext-color)]'>Best rank</span>
                <span className='font-mono font-medium text-[var(--head-color)]'>#{platform.bestRank}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Combined summary + per-platform solved breakdown */}
      <div className='mt-4 border border-[var(--border-color)] rounded-md p-4 bg-[var(--card-bg)] space-y-3'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
          <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-sm'>
            <span className='text-[var(--text-color)]'>
              <span className='font-mono font-semibold text-[var(--head-color)]'>{totalSolved.toLocaleString()}</span> total solved
            </span>
            <span className='text-[var(--border-color)]'>·</span>
            <span className='text-[var(--text-color)]'>
              <span className='font-mono font-semibold text-[var(--head-color)]'>{totalContests}</span> rated contests
            </span>
          </div>

          <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--subtext-color)]'>
            {platforms.map((platform) => {
              const pct = totalSolved > 0 ? Math.round((platform.solved / totalSolved) * 100) : 0;
              const style = PLATFORM_COLORS[platform.key];
              return (
                <span key={platform.key} className='flex items-center gap-1.5'>
                  <span className={`inline-block h-2.5 w-2.5 rounded-xs border ${style.bar}`} />
                  <span className='text-[var(--head-color)] font-medium'>{style.short} {platform.solved}</span>
                  <span>({pct}%)</span>
                </span>
              );
            })}
          </div>
        </div>

        <div className='flex w-full h-3 gap-1'>
          {platforms.map((platform) => {
            const pct = totalSolved > 0 ? (platform.solved / totalSolved) * 100 : 0;
            const style = PLATFORM_COLORS[platform.key];
            return (
              <div
                key={platform.key}
                className={`h-full rounded-sm border ${style.bar} transition-all duration-300`}
                style={{ width: `${pct}%` }}
                title={`${platform.name}: ${platform.solved} solved (${pct.toFixed(1)}%)`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
