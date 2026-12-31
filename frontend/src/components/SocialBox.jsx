import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'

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

export const EmailCopy = ({ email }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is unavailable.
    }
  };

  return (
    <div className='inline-flex items-center border border-[var(--border-color)] rounded-md bg-[var(--card-bg)] font-gabarito text-sm overflow-hidden mb-6'>
      <a
        href={`mailto:${email}`}
        className='inline-flex items-center gap-2 px-3 py-2 text-[var(--head-color)] hover:bg-[var(--hover-bg)] transition-colors duration-200 font-mono text-xs sm:text-sm'
      >
        <Mail size={15} className='text-[var(--subtext-color)] shrink-0' />
        <span>{email}</span>
      </a>
      <button
        type='button'
        onClick={handleCopy}
        aria-label='Copy email address'
        className='inline-flex items-center gap-1.5 px-3 py-2 border-l border-[var(--border-color)] text-xs text-[var(--subtext-color)] hover:text-[var(--head-color)] hover:bg-[var(--hover-bg)] transition-colors duration-200 cursor-pointer'
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}
