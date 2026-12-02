import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { FEATURED_PROJECTS } from '../data/projects';
import OmniDrivePreview from './OmniDrivePreview';

function FeaturedProjects({ onSelectProject }) {
  const prefersReducedMotion = useReducedMotion();

  const tasehinta = FEATURED_PROJECTS.find((p) => p.id === 'tasehinta');
  const omnidrive = FEATURED_PROJECTS.find((p) => p.id === 'omnidrive');
  const paired = FEATURED_PROJECTS.filter(
    (p) => p.id !== 'tasehinta' && p.id !== 'omnidrive'
  );

  const reveal = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div {...reveal} className="max-w-2xl mb-14">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
            style={{ color: 'var(--apple-blue)' }}
          >
            Selected Work
          </p>
          <h2
            id="featured-heading"
            className="mt-2 text-4xl sm:text-5xl font-bold apple-display"
            style={{ color: 'var(--label-primary)' }}
          >
            Featured Projects.
          </h2>
          <p
            className="mt-4 text-lg"
            style={{ color: 'var(--label-secondary)' }}
          >
            Four flagship builds spanning award-winning energy AI, distributed cloud filesystems,
            deep computer vision, and shipped mobile games.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Flagship #1: Tasehinta */}
          {tasehinta && (
            <motion.article
              {...reveal}
              className="apple-card rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--apple-blue-tint)',
                      color: 'var(--apple-blue)',
                    }}
                  >
                    <span>{tasehinta.badge}</span>
                  </div>

                  <p
                    className="mt-4 text-xs font-medium uppercase tracking-wider"
                    style={{ color: 'var(--label-tertiary)' }}
                  >
                    {tasehinta.eyebrow}
                  </p>

                  <div className="flex items-center gap-3 mt-1.5">
                    {tasehinta.logo && (
                      <img src={tasehinta.logo} alt="" className="w-8 h-8" />
                    )}
                    <h3
                      className="text-3xl sm:text-4xl font-bold apple-headline"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {tasehinta.title}
                    </h3>
                  </div>

                  <p
                    className="mt-3 text-[16px] leading-relaxed"
                    style={{ color: 'var(--label-secondary)' }}
                  >
                    {tasehinta.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {tasehinta.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl p-3"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--separator)',
                        }}
                      >
                        <div
                          className="text-lg sm:text-xl font-bold apple-headline"
                          style={{ color: 'var(--label-primary)' }}
                        >
                          {m.value}
                        </div>
                        <div
                          className="text-[11px] font-medium mt-0.5"
                          style={{ color: 'var(--label-secondary)' }}
                        >
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={tasehinta.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                  >
                    {tasehinta.liveLabel}
                    <FaExternalLinkAlt size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProject(tasehinta)}
                    className="apple-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
                  >
                    Case Study
                    <FaArrowRight size={12} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(tasehinta)}
                aria-label="Inspect Tasehinta dashboard screenshots"
                className="lg:col-span-7 p-5 sm:p-8 flex items-center justify-center cursor-pointer group text-left"
                style={{
                  background:
                    'radial-gradient(120% 100% at 85% 0%, rgba(14, 127, 122, 0.16) 0%, rgba(11, 60, 106, 0.12) 55%, transparent 100%), var(--bg-tertiary)',
                }}
              >
                <div
                  className="w-full rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]"
                  style={{
                    border: '1px solid var(--separator-strong)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.18)',
                  }}
                >
                  <img
                    src={tasehinta.media[0].src}
                    alt={tasehinta.media[0].alt}
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </button>
            </motion.article>
          )}

          {/* Flagship #2: OmniDrive */}
          {omnidrive && (
            <motion.article
              {...reveal}
              className="apple-card rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => onSelectProject(omnidrive)}
                aria-label="Inspect OmniDrive architecture and features"
                className="lg:col-span-7 order-2 lg:order-1 min-h-[300px] lg:min-h-[380px] cursor-pointer text-left"
              >
                <OmniDrivePreview />
              </button>

              <div className="lg:col-span-5 order-1 lg:order-2 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      color: 'var(--label-primary)',
                    }}
                  >
                    {omnidrive.badge}
                  </span>

                  <p
                    className="mt-4 text-xs font-medium uppercase tracking-wider"
                    style={{ color: 'var(--label-tertiary)' }}
                  >
                    {omnidrive.eyebrow}
                  </p>

                  <div className="flex items-center gap-3 mt-1.5">
                    {omnidrive.logo && (
                      <img src={omnidrive.logo} alt="" className="w-8 h-8" />
                    )}
                    <h3
                      className="text-3xl sm:text-4xl font-bold apple-headline"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {omnidrive.title}
                    </h3>
                  </div>

                  <p
                    className="mt-3 text-[16px] leading-relaxed"
                    style={{ color: 'var(--label-secondary)' }}
                  >
                    {omnidrive.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {omnidrive.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl p-3"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--separator)',
                        }}
                      >
                        <div
                          className="text-base sm:text-lg font-bold apple-headline"
                          style={{ color: 'var(--label-primary)' }}
                        >
                          {m.value}
                        </div>
                        <div
                          className="text-[11px] font-medium mt-0.5"
                          style={{ color: 'var(--label-secondary)' }}
                        >
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(omnidrive)}
                    className="apple-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
                  >
                    Explore Architecture
                    <FaArrowRight size={12} />
                  </button>
                  <a
                    href={omnidrive.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                  >
                    <FaGithub size={15} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          )}

          {/* Flagships #3 & #4: Paired Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paired.map((project) => (
              <motion.article
                key={project.id}
                {...reveal}
                className="apple-card rounded-[28px] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="w-full aspect-[16/10] overflow-hidden block cursor-pointer group"
                    style={{ backgroundColor: 'var(--bg-tertiary)' }}
                  >
                    <img
                      src={project.media[0].src}
                      alt={project.media[0].alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: 'var(--label-tertiary)' }}
                      >
                        {project.eyebrow}
                      </p>
                      {project.badge && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-tertiary)',
                            color: 'var(--label-primary)',
                          }}
                        >
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3
                      className="mt-2 text-2xl sm:text-[26px] font-bold apple-headline"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-2.5 text-[15px] leading-relaxed"
                      style={{ color: 'var(--label-secondary)' }}
                    >
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 sm:pb-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="apple-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm cursor-pointer"
                  >
                    View Details
                    <FaArrowRight size={11} />
                  </button>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium px-2 py-2 hover:underline"
                      style={{ color: 'var(--apple-blue)' }}
                    >
                      {project.liveLabel || 'Live'}
                      <FaExternalLinkAlt size={11} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium px-2 py-2 hover:underline"
                      style={{ color: 'var(--apple-blue)' }}
                    >
                      <FaGithub size={14} />
                      Source
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
