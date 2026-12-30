import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { NavBar } from '../components/NavBar'
import { Footer } from '../components/Footer'
import { Projects } from '../components/Projects'
import { projects } from '../data/projects'

const categories = ['All', ...new Set(projects.map((project) => project.category))];

export const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Projects — Anas Dharar';
    return () => {
      document.title = 'Anas Dharar - Portfolio';
    };
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <main className='flex-1 flex flex-col items-center md:px-8 md:pt-8 px-4 pt-4'>
        <NavBar />

        <section className='w-full mt-10 font-gabarito'>
          <Link
            to='/'
            className='inline-flex items-center gap-1.5 text-sm text-[var(--subtext-color)] hover:text-[var(--head-color)] transition-colors duration-200 mb-6'
          >
            <ArrowLeft size={15} />
            <span>Back home</span>
          </Link>

          <div className='mb-8'>
            <h1 className='text-4xl md:text-5xl text-[var(--head-color)] font-instrument-serif font-bold border-b-2 border-dashed border-purple-400 w-fit'>
              Projects
            </h1>
            <p className='text-[var(--subtext-color)] text-sm md:text-base mt-3'>
              A collection of full-stack builds, freelance work, hackathon projects, and club event sites.
            </p>
          </div>

          <div className='flex flex-wrap gap-2 mb-8'>
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type='button'
                  onClick={() => setActiveCategory(category)}
                  className={`text-xs md:text-sm font-gabarito px-3 py-1.5 rounded-md border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[var(--head-color)] bg-[var(--hover-bg)] text-[var(--head-color)] font-medium'
                      : 'border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--subtext-color)] hover:border-[var(--subtext-color)] hover:text-[var(--head-color)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <Projects items={filteredProjects} />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ProjectsPage;
