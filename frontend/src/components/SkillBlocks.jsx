const skills = [
  { name: "Next.js", image: null },
  { name: "React", image: "react" },
  { name: "TypeScript", image: null },
  { name: "JavaScript", image: "javascript" },
  { name: "Tailwind CSS", image: "tailwind-css" },
  { name: "FastAPI", image: "fastapi" },
  { name: "Django", image: "django" },
  { name: "Python", image: "python" },
  { name: "C++", image: "cplusplus" },
  { name: "PostgreSQL", image: "postgresql" },
  { name: "Supabase", image: null },
  { name: "Firebase", image: "firebase" },
  { name: "LangGraph", image: null },
  { name: "LiveKit", image: null },
  { name: "Gemini API", image: "gemini-api" },
  { name: "HTML", image: "html" },
  { name: "CSS", image: "css" },
  { name: "Git", image: "git" },
];

const GAP_CLASSES = {
  1: 'gap-1',
  1.5: 'gap-1.5',
  2: 'gap-2',
  3: 'gap-3',
};

export function Box({ prop, size, gap = 2 }) {
  const isSmall = size === 'small';
  const heightClass = isSmall ? 'h-3.5' : 'h-4';
  const textSize = isSmall ? 'text-xs' : 'text-sm';
  const paddingClass = isSmall ? 'px-2 py-1' : 'px-2.5 py-1.5';
  const gapClass = GAP_CLASSES[gap] || 'gap-2';

  return (
    <div className={`flex items-center justify-center ${gapClass} border border-[var(--border-color)] hover:border-[var(--subtext-color)] font-gabarito ${paddingClass} rounded-md transition-colors duration-200 bg-[var(--card-bg)]`}>
      {prop.image && (
        <img src={`/skills/${prop.image}.png`} alt={prop.name} className={`${heightClass} w-auto object-contain`} />
      )}
      <span className={textSize}>{prop.name}</span>
    </div>
  )
}

export const SkillBlocks = () => {
  return (
    <div className='flex flex-wrap items-center justify-center gap-2 w-full mt-5'>
      {skills.map((element) => (
        <Box key={element.name} prop={element} />
      ))}
    </div>
  )
}
