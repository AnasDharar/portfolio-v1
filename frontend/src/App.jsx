import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { NavBar } from './components/NavBar'
import { SpeedInsights } from "@vercel/speed-insights/react"
import { Analytics } from "@vercel/analytics/react"
import { SkillBlocks } from './components/SkillBlocks'
import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { EmailCopy, SocialBox } from './components/SocialBox'
import { Footer } from './components/Footer'
import { Projects } from './components/Projects'
import { Hackathons } from './components/Hackathons'
import { GitHubCalendar } from 'react-github-calendar'
import { CompetitiveProgramming } from './components/CompetitiveProgramming'
import { ProjectDetail } from './pages/ProjectDetail'
import { ProjectsPage } from './pages/ProjectsPage'
import { projects } from './data/projects'

const experience = [
  {
    position: "Lead",
    organization: "Microsoft Learn Students' Club, WCE Sangli",
    duration: "August '25 - Present",
    image: "mlsc.png",
    roles: [
      {
        position: "Lead",
        duration: "2026 - Present",
        details: [
          "Leading the club's overall vision, strategy, and operations as President alongside the core team.",
          "Overseeing technical workshops, events, and flagship initiatives including Walchand Imagine Cup.",
          "Coordinating teams across domains, managing club collaborations, and mentoring junior members."
        ]
      },
      {
        position: "Assistant Secretary",
        duration: "August '25 - 2026",
        details: [
          "Led a 2-day workshop on Microsoft Azure fundamentals for 250+ students.",
          "Delivered technical sessions covering Azure core services and cloud fundamentals.",
          "Managed event planning and execution with the MLSC core team."
        ]
      }
    ]
  },
  {
    position: "ML Research Intern",
    organization: "Veermata Jijabai Technological Institute (VJTI), Mumbai",
    duration: "May '25 - July '25",
    details: [
      "Designed and trained a deep learning pipeline (U-Net + postprocessing) to extract editable agricultural field boundaries from drone imagery.",
      "Designed outputs specifically for human-in-the-loop correction, ensuring predicted boundaries could be manually edited by end users to fix model errors and improve trust in ML outputs."
    ],
    image: "vjti.jpg"
  }
];

const education = [
  {
    degree: "B.Tech in Information Technology",
    college: "Walchand College of Engineering, Sangli",
    duration: "2024 - 2028",
  },
  {
    degree: "Class 12th - Science Stream",
    college: "Rahul International School, Boisar",
    duration: "2023 - 2024",
  }
];

const heroSocials = [
  { name: "GitHub", href: "https://github.com/AnasDharar", icon: "/icons/github.png" },
  { name: "LinkedIn", href: "https://linkedin.com/in/AnasDharar", icon: "/icons/linkedin.png" },
  { name: "X", href: "https://twitter.com/anasdharar", icon: "/icons/twitter.png" },
  { name: "Resume", href: "https://drive.google.com/file/d/1Kr-DOzKvOIAC8DiwvvksSf9lcSxMrLOO/view?usp=sharing", icon: "/icons/resume.png" },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <main className='flex-1 flex flex-col items-center md:px-8 md:pt-8 px-4 pt-4'>
        <NavBar />

        {/* Hero Section */}
        <section className='flex flex-col w-full md:w-5/6 mt-12 text-[var(--text-main)] font-gabarito'>
          <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
            <img
              src='/newpfp.jpeg'
              alt='Anas Dharar'
              className='w-20 h-20 object-cover rounded-full border border-[var(--border-color)] shrink-0'
            />
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full'>
              <div>
                <h1 className='md:text-5xl text-3xl text-[var(--text-main)] font-bold font-instrument-serif border-b-2 border-dashed border-purple-400 w-fit'>
                  Anas Dharar
                </h1>
                <p className='text-[var(--subtext-color)] text-xs sm:text-sm mt-2 font-gabarito'>
                  AI Engineer · 4× Hackathon Winner · ICPC Regionalist 2026 · WCE&apos;28
                </p>
              </div>

              <div className='flex items-center gap-2'>
                {heroSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={social.name}
                    className='p-2 rounded-full hover:bg-[var(--hover-bg)] hover:scale-110 transition-all duration-200'
                  >
                    <img src={social.icon} alt={social.name} className='w-5 h-5 object-contain' />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className='mt-6 border border-[var(--border-color)] rounded-md p-5 bg-[var(--hover-bg)]/35'>
            <ul className='list-disc pl-5 space-y-2.5 text-sm sm:text-base text-[var(--text-color)] leading-relaxed'>
              <li>
                I&apos;m an <span className='font-medium text-[var(--head-color)] border-b border-purple-400'>AI Engineer</span> and full-stack developer building whatever solves a real problem.
              </li>
              <li>
                I like doing <a href='#hackathons' className='font-medium text-[var(--head-color)] border-b border-purple-400 hover:opacity-75 transition-opacity'>hackathons</a>. Participated in 10+ and <span className='font-medium text-[var(--head-color)] border-b border-purple-400'>won 4</span> (most recently Hacktoberfest at VTU Belagavi).
              </li>
              <li>
                Active in <a href='#cp' className='font-medium text-[var(--head-color)] border-b border-purple-400 hover:opacity-75 transition-opacity'>competitive programming</a>: ICPC Regionalist 2026, Specialist on Codeforces, and Knight on LeetCode.
              </li>
              <li>
                Pursuing B.Tech in IT at <span className='font-medium text-[var(--head-color)]'>Walchand College of Engineering, Sangli</span> (2024 - 2028).
              </li>
            </ul>
          </div>
        </section>

        {/* Experience Section */}
        <section id='exp' className='relative flex flex-col justify-center items-center pt-16 w-full md:w-5/6'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-6 border-b-2 border-dashed border-purple-400'>
            Experience
          </h2>
          <div className='w-full space-y-4'>
            {experience.map((exp) => (
              <Experience key={exp.position} prop={exp} />
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id='projects' className='relative flex flex-col justify-center items-center pt-20 w-full'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-8 border-b-2 border-dashed border-purple-400'>
            Projects
          </h2>
          <Projects limit={4} />
          <Link
            to='/projects'
            className='mt-8 inline-flex items-center gap-2 border border-[var(--border-color)] hover:border-[var(--subtext-color)] hover:bg-[var(--hover-bg)] px-4 py-2 rounded-md text-sm font-gabarito text-[var(--head-color)] transition-colors duration-200 group'
          >
            <span>View all {projects.length} projects</span>
            <ArrowRight size={15} className='group-hover:translate-x-0.5 transition-transform duration-200' />
          </Link>
        </section>

        {/* Hackathons Section */}
        <section id='hackathons' className='relative flex flex-col justify-center items-center pt-20 w-full'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-2 border-b-2 border-dashed border-purple-400'>
            Hackathons
          </h2>
          <p className='text-[var(--subtext-color)] text-sm mb-8 text-center'>
            4 wins across solo sprints and national finals.
          </p>
          <Hackathons />
        </section>

        {/* Competitive Programming Section */}
        <section id='cp' className='pt-20 flex flex-col justify-center items-center w-full'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-6 border-b-2 border-dashed border-purple-400'>
            Competitive Programming
          </h2>
          <CompetitiveProgramming />
        </section>

        {/* Tech Stack Section */}
        <section className='relative flex flex-col justify-center items-center pt-20 w-full md:w-5/6'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl border-b-2 border-dashed border-purple-400'>
            Tech Stack I use
          </h2>
          <SkillBlocks />
        </section>

        {/* GitHub Section */}
        <section className='pt-20 flex flex-col justify-center items-center w-full'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-6 border-b-2 border-dashed border-purple-400'>
            Github
          </h2>
          <div className='w-full flex justify-center overflow-x-auto pb-2'>
            <GitHubCalendar username='AnasDharar' blockSize={10} colorScheme='light' />
          </div>
        </section>

        {/* Education Section */}
        <section className='relative flex flex-col justify-center items-center pt-20 w-full md:w-5/6'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-6 border-b-2 border-dashed border-purple-400'>
            Education
          </h2>
          <div className='w-full space-y-4'>
            {education.map((edu) => (
              <Education key={edu.college} prop={edu} />
            ))}
          </div>
        </section>

        {/* Let's Connect Section */}
        <section id='connect' className='relative flex flex-col justify-center items-center pt-20 w-full md:w-5/6'>
          <h2 className='text-[var(--head-color)] font-instrument-serif text-3xl mb-2 border-b-2 border-dashed border-purple-400'>
            Let&apos;s Connect
          </h2>
          <p className='text-[var(--subtext-color)] text-sm mb-5 text-center'>
            Feel free to reach out for collaborations, freelance work, or just a friendly chat.
          </p>
          <EmailCopy email='dhararanas94@gmail.com' />
          <div className='flex flex-wrap justify-center gap-3'>
            <SocialBox name='GitHub' image='github.png' link='https://github.com/AnasDharar' />
            <SocialBox name='LinkedIn' image='linkedin.png' link='https://linkedin.com/in/AnasDharar' />
            <SocialBox name='X' image='twitter.png' link='https://twitter.com/anasdharar' />
            <SocialBox name='Resume' image='resume.png' link='https://drive.google.com/file/d/1Kr-DOzKvOIAC8DiwvvksSf9lcSxMrLOO/view?usp=sharing' />
            <SocialBox name='LeetCode' image='leetcode.png' link='https://leetcode.com/u/anasdharar/' />
            <SocialBox name='CodeForces' image='codeforces.webp' link='https://codeforces.com/profile/anasdharar' />
            <SocialBox name='CodeChef' image='codechef.webp' link='https://www.codechef.com/users/anasdharar' />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <SpeedInsights />
      <ScrollManager />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/projects' element={<ProjectsPage />} />
        <Route path='/projects/:slug' element={<ProjectDetail />} />
        <Route path='*' element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
