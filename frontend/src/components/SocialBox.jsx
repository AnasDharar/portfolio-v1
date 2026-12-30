export const SocialBox = ({ image, name, link }) => {
  return (
    <a
      href={link}
      target='_blank'
      rel='noopener noreferrer'
      className='group flex items-center justify-center gap-2 font-gabarito rounded-full border border-transparent hover:border-[var(--border-color)] transition-colors duration-200 bg-[var(--card-bg)] hover:bg-[var(--hover-bg)] px-3 py-2'
    >
      <img src={`/icons/${image}`} alt={name} className='h-5 w-5 object-contain opacity-85 group-hover:opacity-100 transition-opacity duration-200' />
      <span className='text-[var(--text-color)] text-sm group-hover:text-[var(--head-color)] transition-colors duration-200'>{name}</span>
    </a>
  )
}
