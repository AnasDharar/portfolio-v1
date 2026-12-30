import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export const Experience = ({ prop }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const imageSrc = prop.image.includes('.') ? `/exp/${prop.image}` : `/exp/${prop.image}.jpg`;

  return (
    <div className='border border-[var(--card-border)] rounded-lg p-4 hover:border-neutral-300 transition-colors duration-200 group'>
      <button
        type='button'
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className='flex items-start md:items-center gap-3 w-full text-left cursor-pointer'
      >
        <img src={imageSrc} className='h-14 w-14 object-contain shrink-0 rounded-md' alt={`${prop.organization} logo`} />
        <div className='flex flex-col md:flex-row w-full md:items-center md:justify-between gap-1'>
          <div className='flex flex-col'>
            <h3 className='text-lg text-[var(--head-color)] font-gabarito font-bold'>{prop.position}</h3>
            <p className='text-[var(--text-color)] text-sm'>{prop.organization}</p>
          </div>

          <div className='flex items-center justify-between md:justify-end gap-2 shrink-0'>
            <span className='text-[var(--subtext-color)] text-xs md:text-sm italic'>{prop.duration}</span>
            <span className='p-1 text-[var(--subtext-color)] group-hover:text-[var(--head-color)] group-hover:bg-[var(--hover-bg)] transition-colors duration-200 rounded-md'>
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </div>
        </div>
      </button>

      {isExpanded && prop.roles && (
        <div className='mt-5 ml-7 pl-5 border-l border-[var(--border-color)] space-y-5'>
          {prop.roles.map((role) => (
            <div key={role.position} className='relative'>
              <span className='absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-[var(--subtext-color)] ring-4 ring-[var(--card-bg)]' />
              <div className='flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5'>
                <h4 className='text-sm md:text-base font-gabarito font-bold text-[var(--head-color)]'>
                  {role.position}
                </h4>
                <span className='text-[var(--subtext-color)] text-xs italic'>{role.duration}</span>
              </div>
              <ul className='list-disc pl-4 text-[var(--text-color)] text-sm mt-2 space-y-1.5'>
                {role.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {isExpanded && !prop.roles && (
        <ul className='list-disc pl-5 text-[var(--text-color)] text-sm mt-4 space-y-1.5'>
          {prop.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
