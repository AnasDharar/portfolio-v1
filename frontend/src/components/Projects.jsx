import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Box } from './SkillBlocks'
import { projects } from '../data/projects'

export const Projects = ({ limit, items = projects }) => {
  const displayedProjects = limit ? items.slice(0, limit) : items;

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full'>
      {displayedProjects.map((project) => {
        const limit = project.cardTechCount ?? 4;
        const visibleTech = project.techStack.slice(0, limit);
        const remainingCount = project.techStack.length - visibleTech.length;
        const imageFitClass = project.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover object-top';
        const imageBgClass = project.imageBg || 'bg-neutral-50';

        return (
          <div
            key={project.slug}
            className='flex flex-col border overflow-hidden bg-[var(--card-bg)] border-[var(--card-border)] rounded-xl hover:border-neutral-300 hover:shadow-sm transition-all duration-200 group'
          >
            <Link
              to={`/projects/${project.slug}`}
              className={`block aspect-video w-full overflow-hidden border-b border-[var(--border-color)] ${imageBgClass}`}
            >
              <img
                src={project.image}
                alt={`${project.name} preview`}
                className={`w-full h-full ${imageFitClass} group-hover:scale-105 transition-transform duration-300`}
              />
            </Link>
            <div className='flex flex-col flex-1 p-4 md:p-5'>
              <div className='flex items-center justify-between gap-2 mb-2'>
                <span className='text-[11px] font-gabarito text-[var(--subtext-color)] border border-[var(--border-color)] bg-[var(--card-bg)] px-2 py-0.5 rounded-md'>
                  {project.badge}
                </span>
              </div>
              <Link to={`/projects/${project.slug}`} className='w-fit'>
                <h3 className='text-2xl text-[var(--head-color)] font-gabarito font-bold mb-2.5 border-b-2 border-dashed border-transparent group-hover:border-purple-400 transition-colors duration-200'>
                  {project.name}
                </h3>
              </Link>
              <div className='flex flex-wrap items-center gap-1.5 mb-3.5'>
                {visibleTech.map((tech) => (
                  <Box key={tech.name} size='small' gap={1.5} prop={tech} />
                ))}
                {remainingCount > 0 && (
                  <span className='text-xs text-[var(--subtext-color)] px-1.5 py-1'>
                    +{remainingCount} more
                  </span>
                )}
              </div>
              <p className='text-[var(--subtext-color)] group-hover:text-[var(--text-color)] mb-5 transition-colors duration-200 text-sm leading-relaxed'>
                {project.shortDescription}
              </p>
              <div className='flex flex-wrap items-center justify-between gap-2 mt-auto'>
                <div className='flex flex-wrap gap-2'>
                  {project.liveDemoLink && (
                    <a
                      href={project.liveDemoLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='group/button flex items-center gap-1.5 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-2.5 py-1.5 rounded-md transition-colors duration-200 text-[var(--text-color)] text-xs'
                    >
                      <img src='/icons/internet.png' className='opacity-80 group-hover/button:opacity-100 h-3.5 w-3.5 transition-opacity duration-200' alt='' />
                      <span>Live</span>
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='group/button flex items-center gap-1.5 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-2.5 py-1.5 rounded-md transition-colors duration-200 text-[var(--text-color)] text-xs'
                    >
                      <img src='/icons/github.png' className='opacity-80 group-hover/button:opacity-100 h-3.5 w-3.5 transition-opacity duration-200' alt='' />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className='inline-flex items-center gap-1 text-sm font-medium text-[var(--head-color)] border-b border-dashed border-transparent hover:border-purple-400 transition-colors duration-200'
                >
                  <span>Details</span>
                  <ArrowRight size={14} className='group-hover:translate-x-0.5 transition-transform duration-200' />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  )
}

export default Projects;