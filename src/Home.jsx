import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowDown } from 'react-icons/fa';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectSheet from './components/ProjectSheet';
import Projects from './Projects';
import About from './About';
import Contact from './Contact';

const HIGHLIGHTS = [
  { value: '1st Place', label: 'Turku Energia · Since AI 2026' },
  { value: '10+', label: 'Shipped AI, Cloud & Game Builds' },
  { value: '2', label: 'Published Google Play Titles' },
];

function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Apple Studio Hero */}
      <section
        id="home"
        className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background:
            'radial-gradient(85% 65% at 50% 0%, var(--apple-blue-tint) 0%, transparent 72%), var(--bg-primary)',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
          >
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--label-secondary)',
                border: '1px solid var(--separator)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--apple-green)' }}
                aria-hidden="true"
              />
              Full-Stack Engineer · AI Systems · Game Developer
            </span>
          </motion.div>

          <motion.h1
            className="mt-7 text-5xl sm:text-6xl md:text-7xl font-bold apple-display"
            style={{ color: 'var(--label-primary)' }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: 0.06 }}
          >
            Md. Sakibul Alam Patwary.
          </motion.h1>

          <motion.p
            className="mt-6 text-xl sm:text-2xl max-w-2xl mx-auto leading-snug"
            style={{ color: 'var(--label-secondary)' }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: 0.14 }}
          >
            Building intelligent forecasting engines, unified cloud filesystems, and tactile
            interactive experiences—designed with clarity and engineered to ship.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: 0.22 }}
          >
            <a
              href="#featured"
              onClick={(e) => scrollTo(e, 'featured')}
              className="apple-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-[15px]"
            >
              Explore Featured Work
              <FaArrowDown size={12} />
            </a>
            <a
              href="#projects"
              onClick={(e) => scrollTo(e, 'projects')}
              className="apple-btn-secondary inline-flex items-center px-7 py-3.5 text-[15px]"
            >
              All Projects
            </a>
          </motion.div>

          {/* Subtle Metric Strip */}
          <motion.div
            className="mt-16 pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto"
            style={{ borderTop: '1px solid var(--separator)' }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: 0.32 }}
          >
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div
                  className="text-2xl font-bold apple-headline"
                  style={{ color: 'var(--label-primary)' }}
                >
                  {item.value}
                </div>
                <div
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--label-secondary)' }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <FeaturedProjects onSelectProject={setSelectedProject} />
      <Projects onSelectProject={setSelectedProject} />
      <About />
      <Contact />

      <ProjectSheet
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default Home;
