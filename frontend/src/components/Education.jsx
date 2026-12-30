export const Education = ({ prop }) => {
  return (
    <div className='border border-[var(--card-border)] rounded-lg p-4 hover:border-neutral-300 transition-colors duration-200 w-full'>
      <div className='flex items-center gap-3'>
        {prop.image && <img src={`/exp/${prop.image}.jpg`} className='h-14 w-14 object-contain shrink-0 rounded-md' alt={`${prop.college} logo`} />}
        <div className='flex flex-col md:flex-row w-full md:items-center md:justify-between gap-1'>
          <div className='flex flex-col'>
            <h3 className='text-base md:text-lg text-[var(--head-color)] font-gabarito font-bold'>{prop.college}</h3>
            <p className='text-[var(--text-color)] text-sm'>{prop.degree}</p>
          </div>

          <div className='flex items-center shrink-0'>
            <span className='text-[var(--subtext-color)] text-xs md:text-sm italic'>{prop.duration}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
