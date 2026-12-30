import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp, Trophy } from 'lucide-react'

const hackathons = [
  {
    id: 'hacktoberfest-2026',
    title: 'Hacktober Hack Day',
    organizer: 'GDG on Campus · VTU Belagavi',
    award: 'Best Use of Partner Technology',
    date: '2026',
    image: '/hackathons/hacktoberfest.png',
    imagePosition: 'object-top',
    summary:
      'Built a GeoGuessr-style game for Indian cultural heritage sites in a 4-hour sprint—my first offline solo hackathon.',
    details: [
      'Won 1 of 6 award categories at the Hacktoberfest Hack Day hosted by GDG on Campus VTU Belagavi.',
      'Gamified learning about Indian heritage locations with an interactive location-guessing experience and bonus side features.',
      'Marks my 4th hackathon win overall.'
    ],
    team: 'Solo'
  },
  {
    id: 'mit-adt-2026',
    title: 'MIT ADT AI Grand Challenge 2026',
    organizer: 'MIT Art, Design and Technology University, Pune',
    award: '1st Place · Agri-2 Track',
    date: '2026',
    image: '/hackathons/mit-adt.png',
    imagePosition: 'object-center',
    summary:
      'Built an AI-powered smart irrigation system combining live sensor hardware, crop prioritization, and a native-language voice agent.',
    details: [
      'Automated irrigation decisions using soil moisture, humidity, temperature, crop stage, soil type, and weather forecasts.',
      'Added multi-crop water prioritization, image-based disease detection, fertilizer recommendations, lifecycle advisories, and field analytics.',
      'Integrated a Sarvam AI voice agent so farmers can query field data and control water supply in their native language.',
      'First time integrating software and AI agents directly with physical hardware.'
    ],
    team: 'Team Linear Depression · Sumit Kudalkar, Sweta Patel, Pratik Naik, Shardul Funde, Anas Dharar'
  },
  {
    id: 'rit-2026',
    title: 'RIT Hackathon',
    organizer: 'Rajarambapu Institute of Technology',
    award: '1st Place',
    date: 'March 2026',
    image: '/hackathons/rit.png',
    imagePosition: 'object-[center_30%]',
    summary:
      'Turned around a rough first evaluation in 24 hours to finish 1st among 50+ teams—just 5 days after WCE Hackathon.',
    details: [
      'Entered with minimal prep only 2 days after WCE Hackathon, then rebuilt the architecture and workflow from scratch overnight.',
      'Focused on 3 flagship features, polished UI to stand out from templated prototypes, and scripted a crisp demo pitch.',
      'Biggest takeaway: clear explanation keeps the whole team aligned and wins evaluations.'
    ],
    team: 'Team Linear Depression · Shardul Funde, Sweta Patel, Pratik Naik, Anas Dharar'
  },
  {
    id: 'wce-acm-2026',
    title: 'WCE ACM National Hackathon',
    organizer: 'WCE ACM Student Chapter · VISION 2026',
    award: '2nd Runner-Up',
    date: 'March 2026',
    image: '/hackathons/wce-acm.png',
    imagePosition: 'object-center',
    summary:
      'Built ManahArogya, an end-to-end mental wellness ecosystem with voice therapy agents, emotion detection, and counselor booking.',
    details: [
      'Created specialized LiveKit + Sarvam AI voice therapy rooms, DeepFace mood detection, and an agentic wellness assistant.',
      'Included PHQ-9/GAD-7 screenings, habit tracking, guided breathing exercises, community discussions, and therapist/admin portals.',
      'Deployed full-stack across Next.js, FastAPI, LangGraph, Cerebras Cloud, and PostgreSQL/Supabase.'
    ],
    team: 'Team Apex · Pratik Naik, Shardul Funde, Anas Dharar, Shruti Pawar',
    projectLink: {
      label: 'View ManahArogya',
      to: '/projects/manahaarogya'
    }
  }
];

export const Hackathons = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start font-gabarito'>
      {hackathons.map((hack) => {
        const isExpanded = expandedId === hack.id;
        return (
          <div
            key={hack.id}
            className='flex flex-col border border-[var(--card-border)] hover:border-neutral-300 hover:shadow-sm rounded-xl overflow-hidden bg-[var(--card-bg)] transition-all duration-200 group'
          >
            <div className='aspect-video w-full overflow-hidden border-b border-[var(--border-color)] bg-neutral-50'>
              <img
                src={hack.image}
                alt={`${hack.title} prize ceremony`}
                className={`w-full h-full object-cover ${hack.imagePosition} group-hover:scale-103 transition-transform duration-300`}
              />
            </div>

            <div className='flex flex-col flex-1 p-4 md:p-5'>
              <div className='mb-2'>
                <span className='inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-md border border-[var(--border-color)] bg-[var(--hover-bg)]/60 text-[var(--head-color)]'>
                  <Trophy size={11} className='text-[var(--subtext-color)] shrink-0' />
                  <span>{hack.award}</span>
                </span>
              </div>

              <h3 className='text-xl text-[var(--head-color)] font-gabarito font-bold'>
                {hack.title}
              </h3>
              <p className='text-xs text-[var(--subtext-color)] mb-2.5'>
                {hack.organizer} · {hack.date}
              </p>

              <p className='text-sm text-[var(--text-color)] leading-relaxed'>
                {hack.summary}
              </p>

              {isExpanded && (
                <div className='mt-4 pt-3 border-t border-[var(--border-color)] space-y-2.5'>
                  <ul className='list-disc pl-4 space-y-1.5 text-sm text-[var(--text-color)] leading-relaxed'>
                    {hack.details.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <p className='text-xs text-[var(--subtext-color)] pt-1'>
                    <span className='font-medium text-[var(--head-color)]'>Team:</span> {hack.team}
                  </p>
                </div>
              )}

              <div className='flex flex-wrap items-center justify-between gap-3 mt-auto pt-4'>
                <button
                  type='button'
                  onClick={() => toggle(hack.id)}
                  aria-expanded={isExpanded}
                  className='inline-flex items-center gap-1 text-xs font-medium text-[var(--subtext-color)] hover:text-[var(--head-color)] border border-[var(--border-color)] hover:border-[var(--subtext-color)] px-2.5 py-1.5 rounded-md transition-colors duration-200 cursor-pointer'
                >
                  <span>{isExpanded ? 'Show less' : 'Story & details'}</span>
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {hack.projectLink && (
                  <Link
                    to={hack.projectLink.to}
                    className='inline-flex items-center gap-1 text-xs font-medium text-[var(--head-color)] border-b border-dashed border-transparent hover:border-purple-400 transition-colors duration-200'
                  >
                    <span>{hack.projectLink.label}</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
