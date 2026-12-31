import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { NavBar } from '../components/NavBar'
import { Footer } from '../components/Footer'
import { Box } from '../components/SkillBlocks'
import { getProjectBySlug, projects } from '../data/projects'

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project ? `${project.name} — Anas Dharar` : 'Project Not Found — Anas Dharar';
    return () => {
      document.title = 'Anas Dharar - Portfolio';
    };
  }, [project]);

  if (!project) {
    return (
      <>
        <main className='flex-1 flex flex-col items-center md:px-8 md:pt-8 px-4 pt-4'>
          <NavBar />
          <div className='w-full md:w-5/6 py-24 text-center font-gabarito'>
            <h1 className='font-instrument-serif text-4xl text-[var(--head-color)] mb-3'>Project not found</h1>
            <p className='text-[var(--subtext-color)] text-sm mb-6'>
              That project page doesn&apos;t exist or may have moved.
            </p>
            <Link
              to='/projects'
              className='inline-flex items-center gap-2 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-4 py-2 rounded-md text-sm text-[var(--text-color)] transition-colors duration-200'
            >
              <ArrowLeft size={16} />
              <span>Back to projects</span>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const imageFitClass = project.imageFit === 'contain' ? 'object-contain p-8 md:p-12' : 'object-cover object-top';
  const imageBgClass = project.imageBg || 'bg-neutral-50';

  return (
    <>
      <main className='flex-1 flex flex-col items-center md:px-8 md:pt-8 px-4 pt-4'>
        <NavBar />

        <article className='w-full md:w-5/6 mt-10 font-gabarito'>
          <Link
            to='/projects'
            className='inline-flex items-center gap-1.5 text-sm text-[var(--subtext-color)] hover:text-[var(--head-color)] transition-colors duration-200 mb-6'
          >
            <ArrowLeft size={15} />
            <span>Back to projects</span>
          </Link>

          <div className='flex flex-wrap items-center gap-2 mb-3'>
            <span className='text-xs font-gabarito text-[var(--subtext-color)] border border-[var(--border-color)] bg-[var(--card-bg)] px-2.5 py-1 rounded-md'>
              {project.badge}
            </span>
          </div>

          <h1 className='text-4xl md:text-5xl text-[var(--head-color)] font-instrument-serif font-bold border-b-2 border-dashed border-purple-400 w-fit'>
            {project.name}
          </h1>

          <p className='text-[var(--text-color)] text-base md:text-lg leading-relaxed mt-4'>
            {project.shortDescription}
          </p>

          {(project.liveDemoLink || project.githubLink) && (
            <div className='flex flex-wrap gap-3 mt-5'>
              {project.liveDemoLink && (
                <a
                  href={project.liveDemoLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-3.5 py-2 rounded-md transition-colors duration-200 text-[var(--text-color)] text-sm'
                >
                  <img src='/icons/internet.png' className='h-4 w-4 opacity-80' alt='' />
                  <span>Live Demo</span>
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-3.5 py-2 rounded-md transition-colors duration-200 text-[var(--text-color)] text-sm'
                >
                  <img src='/icons/github.png' className='h-4 w-4 opacity-80' alt='' />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}

          {/* Hero Preview */}
          <div className={`mt-8 aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-color)] ${imageBgClass}`}>
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className={`w-full h-full ${imageFitClass}`}
            />
          </div>

          {/* Metadata Strip */}
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 p-4 border border-[var(--border-color)] rounded-lg bg-[var(--hover-bg)]/40'>
            <div>
              <div className='text-xs uppercase tracking-wide text-[var(--subtext-color)] mb-0.5'>Role</div>
              <div className='text-sm text-[var(--head-color)] font-medium'>{project.role}</div>
            </div>
            <div>
              <div className='text-xs uppercase tracking-wide text-[var(--subtext-color)] mb-0.5'>Category</div>
              <div className='text-sm text-[var(--head-color)] font-medium'>{project.categories.join(' · ')}</div>
            </div>
            <div>
              <div className='text-xs uppercase tracking-wide text-[var(--subtext-color)] mb-0.5'>Context</div>
              <div className='text-sm text-[var(--head-color)] font-medium'>{project.timeline}</div>
            </div>
          </div>

          {/* Overview */}
          <section className='mt-10'>
            <h2 className='text-2xl md:text-3xl text-[var(--head-color)] font-instrument-serif border-b-2 border-dashed border-purple-400 w-fit mb-4'>
              Overview
            </h2>
            <div className='space-y-3 text-sm md:text-base text-[var(--text-color)] leading-relaxed'>
              {project.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Detailed Sections */}
          {project.sections.map((section) => (
            <section key={section.title} className='mt-10'>
              <h2 className='text-2xl md:text-3xl text-[var(--head-color)] font-instrument-serif border-b-2 border-dashed border-purple-400 w-fit mb-4'>
                {section.title}
              </h2>

              {section.note && (
                <p className='text-xs md:text-sm text-[var(--text-color)] bg-[var(--hover-bg)]/60 border border-[var(--border-color)] rounded-md px-4 py-3 mb-5 leading-relaxed'>
                  {section.note}
                </p>
              )}

              {section.flow && (
                <div className='grid grid-cols-1 sm:grid-cols-4 gap-2 mb-6'>
                  {section.flow.map((step, index) => (
                    <div
                      key={step}
                      className='border border-[var(--border-color)] rounded-md p-3 bg-[var(--card-bg)] text-xs text-[var(--text-color)] leading-snug'
                    >
                      <span className='text-[var(--subtext-color)] font-mono text-[11px] border-b border-dashed border-purple-400 inline-block mb-1.5'>
                        0{index + 1}
                      </span>
                      <div>{step}</div>
                    </div>
                  ))}
                </div>
              )}

              <ul className='list-disc pl-5 space-y-2.5 text-sm md:text-base text-[var(--text-color)] leading-relaxed'>
                {section.items.map((item) => (
                  <li key={item.label}>
                    <span className='font-semibold text-[var(--head-color)]'>{item.label}:</span>{' '}
                    {item.text}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Tech Stack */}
          <section className='mt-10'>
            <h2 className='text-2xl md:text-3xl text-[var(--head-color)] font-instrument-serif border-b-2 border-dashed border-purple-400 w-fit mb-4'>
              Tech Stack
            </h2>
            <div className='flex flex-wrap gap-2'>
              {project.techStack.map((tech) => (
                <Box key={tech.name} prop={tech} size='small' gap={1.5} />
              ))}
            </div>
          </section>

          {/* Prev / Next Project Navigation */}
          <nav className='mt-14 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row justify-between gap-4'>
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className='group flex items-center gap-2 text-sm text-[var(--subtext-color)] hover:text-[var(--head-color)] transition-colors duration-200'
              >
                <ArrowLeft size={16} className='shrink-0 group-hover:-translate-x-0.5 transition-transform duration-200' />
                <div>
                  <div className='text-xs text-[var(--subtext-color)]'>Previous</div>
                  <div className='font-semibold text-[var(--head-color)]'>{prevProject.name}</div>
                </div>
              </Link>
            ) : <div />}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className='group flex items-center justify-end gap-2 text-sm text-right text-[var(--subtext-color)] hover:text-[var(--head-color)] transition-colors duration-200'
              >
                <div>
                  <div className='text-xs text-[var(--subtext-color)]'>Next</div>
                  <div className='font-semibold text-[var(--head-color)]'>{nextProject.name}</div>
                </div>
                <ArrowRight size={16} className='shrink-0 group-hover:translate-x-0.5 transition-transform duration-200' />
              </Link>
            )}
          </nav>
        </article>
      </main>

      <Footer />
    </>
  );
};

export default ProjectDetail;
