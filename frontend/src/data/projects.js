export const projects = [
  {
    slug: "manahaarogya",
    name: "ManahArogya",
    categories: ["Hackathon", "AI", "Backend"],
    badge: "2nd Runner-Up · WCE Hackathon 2026",
    role: "Full-Stack & AI Developer",
    timeline: "March 2026 · VISION 2026",
    image: "/projects/manahaarogya.png",
    shortDescription:
      "AI-powered mental wellness and therapy support platform combining clinical screenings, live emotion analysis, voice therapy, and therapist care.",
    overview: [
      "Built by Team Apex for WCE Hackathon 2026 (VISION 2026), organized by the WCE ACM Student Chapter, where it won 2nd Runner-Up. ManahArogya tackles hesitation around early mental health screening, lack of between-session support, and fragmented care workflows.",
      "It brings guided self-assessments, emotion-aware AI chat and voice companions, habit tracking, moderated peer support, and dedicated therapist and admin portals into a single unified web app."
    ],
    techStack: [
      { name: "Next.js", image: null },
      { name: "React", image: "react" },
      { name: "Tailwind CSS", image: "tailwind-css" },
      { name: "FastAPI", image: "fastapi" },
      { name: "Python", image: "python" },
      { name: "PostgreSQL", image: "postgresql" },
      { name: "Firebase", image: "firebase" },
      { name: "SQLModel", image: null },
      { name: "LangGraph", image: null },
      { name: "Cerebras", image: null },
      { name: "DeepFace", image: null },
      { name: "OpenCV", image: null },
      { name: "LiveKit", image: null },
      { name: "Sarvam AI", image: null }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Key Features",
        type: "bullets",
        items: [
          {
            label: "Clinical Assessments & Insights",
            text: "Guided PHQ-9 and GAD-7 self-assessments with automated scoring, session history, risk alerts, and daily AI insights."
          },
          {
            label: "Facial Emotion Analysis",
            text: "Real-time facial expression detection using DeepFace and OpenCV to complement mood logs and stream live emotion context into voice sessions."
          },
          {
            label: "AI Voice Therapy Companion",
            text: "Hands-free, emotion-aware voice conversations powered by LiveKit WebRTC rooms, Silero VAD, and Sarvam AI (STT, LLM, TTS)."
          },
          {
            label: "Streaming AI Chatbot",
            text: "Multi-turn mental wellness assistant with persistent history and streaming responses built on LangGraph and Cerebras."
          },
          {
            label: "Habit Tracker & AI Coach",
            text: "Onboarding, daily completions, streaks, weekly/category analytics, guided wellness exercises, and an AI habit coach."
          },
          {
            label: "Therapist & Admin Portals",
            text: "Counselor slot booking with Google Calendar sync, patient insights and clinical notes, moderated peer community, and an admin console for safety alerts."
          }
        ]
      }
    ],
    liveDemoLink: "https://manahaarogya.vercel.app/",
    githubLink: "https://github.com/AnasDharar/WCEHackathon2026_Apex"
  },
  {
    slug: "rehnedo",
    name: "RehneDo",
    categories: ["Backend"],
    badge: "Freelance · Full-Stack",
    role: "Full-Stack Developer",
    timeline: "2026",
    image: "/projects/rehnedo.png",
    imageFit: "contain",
    imageBg: "bg-[#f4f6f9]",
    shortDescription:
      "Two-sided flat and flatmate discovery platform built for India with lifestyle matching, realtime messaging, and a hardened admin portal.",
    overview: [
      "RehneDo (internally Homato) is a two-sided housing and flatmate discovery platform tailored for India—supporting INR pricing, locality search, and rooms, shared flats, entire flats, and PGs.",
      "The platform separates property listings from a dedicated flatmate directory so people can either list a space or find compatible roommates based on real lifestyle preferences, with direct realtime messaging tying everything together."
    ],
    techStack: [
      { name: "Next.js", image: null },
      { name: "React", image: "react" },
      { name: "TypeScript", image: null },
      { name: "Tailwind CSS", image: "tailwind-css" },
      { name: "FastAPI", image: "fastapi" },
      { name: "Python", image: "python" },
      { name: "PostgreSQL", image: "postgresql" },
      { name: "Supabase", image: null }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Core Product",
        type: "bullets",
        items: [
          {
            label: "Property Listings",
            text: "Browse, filter, create, edit, shortlist, review, report, and manage listing statuses (draft, active, filled)."
          },
          {
            label: "Flatmate Directory",
            text: "Dedicated need_room and have_room posts with rich lifestyle filters—diet, work style, sleep schedule, cleanliness, smoking/drinking, pets, guests, languages, and photos."
          },
          {
            label: "Direct Messaging & Auth",
            text: "Two-pane realtime chat backed by Supabase Realtime attached to either property or flatmate listings, with email/password and Google OAuth."
          },
          {
            label: "Private Admin Portal",
            text: "Analytics overview, member directory with signup timestamps and listing counts, flatmate moderation, listing creation, and user report handling."
          }
        ]
      },
      {
        title: "Architecture Highlights",
        type: "bullets",
        items: [
          {
            label: "Same-Origin API Routing",
            text: "Next.js proxies /api/* to FastAPI in both local development and Vercel deployments, avoiding CORS friction while pairing Next.js UI with FastAPI/Pydantic."
          },
          {
            label: "Dedicated Flatmate Schema",
            text: "Kept flatmate_listings separate from profiles with composite indexes and reused conversations cleanly for both listing types."
          },
          {
            label: "Database-Enforced Security",
            text: "Row Level Security (RLS) and security-definer helpers handle authorization, profile provisioning, and admin checks directly inside Postgres."
          },
          {
            label: "Hardened Admin Sessions",
            text: "Isolated admin entry backed by hashed route keys, pgcrypto password verification in Postgres, and HMAC-signed HttpOnly SameSite=Strict cookies."
          }
        ]
      }
    ],
    liveDemoLink: "https://www.rehnedo.in/",
    githubLink: null
  },
  {
    slug: "broduction",
    name: "The Broduction Team",
    categories: ["Frontend"],
    badge: "Freelance · Frontend",
    role: "Frontend Developer",
    timeline: "Freelance Project",
    image: "/projects/broduction.png",
    shortDescription:
      "Frontend website for a videography agency, built with bold editorial typography and inline video previews that put their footage front and center.",
    overview: [
      "Designed and developed the frontend website for The Broduction Team, a videography agency that wanted its online presence to feel sharp, cinematic, and unmistakably different from template agency sites.",
      "Every layout choice centered around how a videography team actually sells its work—letting motion and reel snippets grab attention immediately, keeping navigation stripped down to what matters, and guiding prospective clients straight to a conversation."
    ],
    techStack: [
      { name: "React", image: "react" },
      { name: "Tailwind CSS", image: "tailwind-css" },
      { name: "JavaScript", image: "javascript" },
      { name: "HTML", image: "html" },
      { name: "CSS", image: "css" }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Built Around a Videography Agency's Needs",
        type: "bullets",
        items: [
          {
            label: "Footage-First Hero",
            text: "Paired high-impact condensed display typography with inline video frames inside the headline so visitors experience the agency's visual style within the first second."
          },
          {
            label: "Distraction-Free Showcase",
            text: "Used a dark, minimal canvas that avoids competing with color grading or frame composition across documentary and commercial reels."
          },
          {
            label: "Focused Client Flow",
            text: "Kept navigation intentionally lean (Works, About, Let's Talk) so potential clients can scan past productions and reach out without friction."
          }
        ]
      }
    ],
    liveDemoLink: "https://www.thebroductionteam.com/",
    githubLink: null
  },
  {
    slug: "walchand-imagine-cup-2027",
    name: "Walchand Imagine Cup 2027",
    categories: ["Frontend"],
    badge: "Club Event · Frontend",
    role: "Frontend Developer & Designer",
    timeline: "WCE MLSC · 2027 Edition",
    image: "/projects/walchand-imagine-cup.png",
    shortDescription:
      "Event landing page for WCE MLSC crafted around halftone, dither, and ASCII visuals—a minimal, modern break from generic AI-generated event sites.",
    overview: [
      "Built the official landing page for Walchand Imagine Cup 2027, an event hosted by the Microsoft Learn Students' Club (WCE MLSC) in collaboration with the Walchand Engineering & Innovation Council.",
      "With so many event websites starting to look identical in the era of AI-generated templates, I deliberately steered the page toward a minimal, handcrafted aesthetic inspired by recent web design trends—anchored by halftone, dither, and ASCII visual textures."
    ],
    techStack: [
      { name: "React", image: "react" },
      { name: "Tailwind CSS", image: "tailwind-css" },
      { name: "JavaScript", image: "javascript" },
      { name: "HTML", image: "html" },
      { name: "CSS", image: "css" }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Design Direction & Highlights",
        type: "bullets",
        items: [
          {
            label: "Halftone, Dither & ASCII Theme",
            text: "Used pixelated dither patterns, halftone illustrations, and subtle gridlines to give the page tactile character instead of glossy gradients."
          },
          {
            label: "Minimal & Intentional",
            text: "Balanced the expressive artwork with generous whitespace, sharp cobalt-blue and orange accents, and crisp retro-inspired typography."
          },
          {
            label: "Event Essentials",
            text: "Structured clear entry points for About, Schedule, Tracks, Prizes, Incubation Partner visibility, direct registration, and brochure access."
          }
        ]
      }
    ],
    liveDemoLink: "https://wic.wcemlsc.org/",
    githubLink: null
  },
  {
    slug: "sg-bharat",
    name: "SG Bharat",
    categories: ["Frontend"],
    badge: "Freelance · Web & Product Strategy",
    role: "Frontend Developer & Digital Solutions Consultant",
    timeline: "Freelance Engagement",
    image: "/projects/sg-bharat.png",
    shortDescription:
      "Multi-page corporate website for an FMCG growth ecosystem, paired with business analysis and procurement platform architecture for SGB Connect.",
    overview: [
      "Worked with Sahil Group Bharat (SG Bharat), an integrated FMCG growth ecosystem, to build its corporate digital presence and translate its business operations into a structured software plan.",
      "Beyond frontend development, I partnered directly on the business side—mapping their ecosystem offerings, analysing real procurement workflows, defining system requirements, and preparing the technical proposal for their next digital platform."
    ],
    techStack: [
      { name: "Next.js", image: null },
      { name: "React", image: "react" },
      { name: "Tailwind CSS", image: "tailwind-css" },
      { name: "JavaScript", image: "javascript" }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Corporate Website Development",
        type: "bullets",
        items: [
          {
            label: "Multi-Page Architecture",
            text: "Built responsive pages across core company views (Home, About, Founder, Gallery), ecosystem pillars (Product, Platform, Programme, Academy, Finance, Expansion), initiatives (IBE, IBM, IBC, IWE, NEEV), digital platforms, and Insights/Blogs/E-books."
          },
          {
            label: "Clear Positioning",
            text: "Structured navigation and visual hierarchy so aspiring entrepreneurs and scaling FMCG businesses can understand how each initiative connects as one ecosystem."
          }
        ]
      },
      {
        title: "Business Analysis & SGB Connect (Scoped Proposal)",
        type: "note",
        note: "Important distinction: The corporate website above is delivered work. SGB Connect below covers requirements analysis, workflow design, and proposed system architecture—not a completed implementation.",
        flow: [
          "Customer browses & submits inquiry/order",
          "SG Connect Operations evaluates & assigns vendor",
          "Assigned Vendor fulfils & updates status",
          "Customer receives fulfilment via SG Connect"
        ],
        items: [
          {
            label: "Managed Procurement Model",
            text: "Simplified a broad marketplace idea into a managed procurement and vendor-fulfilment workflow keeping SG Connect as the central customer-facing layer."
          },
          {
            label: "Module & Role Definition",
            text: "Scoped Customer, Operations, and Vendor portals along with backend REST APIs, authentication, database structure, and future mobile app surfaces."
          },
          {
            label: "Vendor Allocation Criteria",
            text: "Identified key assignment factors: product availability, proximity, delivery time, business preference, and vendor performance."
          },
          {
            label: "Proposal & Commercials",
            text: "Handled client requirement discussions, phase separation (core vs future enhancements), timeline estimation, and prepared a formal proposal (₹1,40,000 · 4–5 month timeline)."
          }
        ]
      }
    ],
    liveDemoLink: "https://www.sahilgroupbharat.com/",
    githubLink: null
  },
  {
    slug: "firesolve",
    name: "FireSolve",
    categories: ["Backend"],
    badge: "Full-Stack Web App",
    role: "Full-Stack Developer",
    timeline: "Personal Project",
    image: "/projects/firesolve.png",
    shortDescription:
      "Platform to track Problems of the Day (POTDs) across LeetCode while curating daily problems for CodeChef and CodeForces.",
    overview: [
      "FireSolve helps competitive programmers stay consistent by bringing daily problem tracking under one roof. While LeetCode offers an official Problem of the Day, platforms like CodeChef and CodeForces do not—FireSolve fills that gap by curating daily problems for them too."
    ],
    techStack: [
      { name: "Django", image: "django" },
      { name: "Python", image: "python" },
      { name: "JavaScript", image: "javascript" },
      { name: "Tailwind-CSS", image: "tailwind-css" },
      { name: "PostgreSQL", image: "postgresql" }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Key Highlights",
        type: "bullets",
        items: [
          {
            label: "Unified POTD Tracking",
            text: "Tracks daily problems across LeetCode, CodeChef, and CodeForces from a single dashboard."
          },
          {
            label: "Curated Daily Sets",
            text: "Automatically surfaces curated Problems of the Day for platforms that lack native POTD support."
          }
        ]
      }
    ],
    liveDemoLink: "https://firesolve.onrender.com",
    githubLink: "https://github.com/AnasDharar/FireSolve"
  },
  {
    slug: "low-signal",
    name: "Low Signal",
    categories: ["Hackathon", "AI", "Backend"],
    badge: "Hackathon · AI · Full-Stack",
    role: "Full-Stack Developer",
    timeline: "Hackathon Project",
    image: "/projects/lowsignal.png",
    shortDescription:
      "An offline-first, multilingual AI learning platform designed for rural and low-connectivity regions.",
    overview: [
      "LowSignal is built around the idea that reliable learning tools shouldn't require high-speed internet. It combines an offline-first frontend with multilingual AI assistance tailored for students in rural and low-connectivity environments."
    ],
    techStack: [
      { name: "React", image: "react" },
      { name: "JavaScript", image: "javascript" },
      { name: "Tailwind-CSS", image: "tailwind-css" },
      { name: "Firebase", image: "firebase" },
      { name: "Gemini-API", image: "gemini-api" },
      { name: "FastAPI", image: "fastapi" }
    ],
    cardTechCount: 4,
    sections: [
      {
        title: "Key Highlights",
        type: "bullets",
        items: [
          {
            label: "Offline-First Experience",
            text: "Designed to remain useful when connectivity is intermittent or unavailable."
          },
          {
            label: "Multilingual AI Support",
            text: "Integrates Gemini API with a FastAPI backend to deliver accessible explanations across languages."
          }
        ]
      }
    ],
    liveDemoLink: "https://lowsignal-c1734.web.app/",
    githubLink: "https://github.com/AnasDharar/LowSignal"
  }
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
