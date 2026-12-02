import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { PROJECT_CATEGORIES, PROJECTS } from './data/projects';
import OmniDrivePreview from './components/OmniDrivePreview';

function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--separator)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Apple Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
              style={{ color: 'var(--apple-blue)' }}
            >
              Complete Archive
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl sm:text-5xl font-bold apple-display"
              style={{ color: 'var(--label-primary)' }}
            >
              All Projects.
            </h2>
          </div>

          {/* Apple Segmented Control (HIG segmented-controls.md) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap p-1 rounded-full self-start md:self-auto"
            style={{
              backgroundColor: 'var(--bg-tertiary)',
              border: '1px solid var(--separator)',
            }}
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="relative px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full transition-colors cursor-pointer"
                  style={{
                    color: isSelected
                      ? 'var(--label-primary)'
                      : 'var(--label-secondary)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'active-segment'}
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid — Opaque Elevated Content Surfaces */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const cover = project.media[0];
            return (
              <article
                key={project.id}
                className="apple-card-elevated rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className="relative w-full aspect-[16/10] block overflow-hidden cursor-pointer group"
                    style={{ backgroundColor: 'var(--bg-tertiary)' }}
                  >
                    {cover?.type === 'omnidrive-preview' ? (
                      <OmniDrivePreview compact />
                    ) : cover?.type === 'video' ? (
                      <video
                        src={cover.src}
                        className="w-full h-full object-cover"
                        muted
                        autoPlay
                        loop
                        playsInline
                      />
                    ) : (
                      <img
                        src={cover?.src}
                        alt={cover?.alt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}

                    {project.featured && (
                      <span
                        className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold liquid-glass-clear"
                      >
                        Featured
                      </span>
                    )}
                  </button>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className="font-medium truncate"
                        style={{ color: 'var(--label-tertiary)' }}
                      >
                        {project.eyebrow}
                      </span>
                      <span
                        className="apple-mono shrink-0"
                        style={{ color: 'var(--label-tertiary)' }}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className="mt-1.5 text-xl font-bold apple-headline"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-2 text-[14px] leading-relaxed line-clamp-3"
                      style={{ color: 'var(--label-secondary)' }}
                    >
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--label-secondary)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span
                          className="px-2 py-1 text-[11px] font-medium"
                          style={{ color: 'var(--label-tertiary)' }}
                        >
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ borderTop: '1px solid var(--separator)' }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer hover:underline"
                    style={{ color: 'var(--apple-blue)' }}
                  >
                    Details
                    <FaArrowRight size={11} />
                  </button>

                  <div className="flex items-center gap-1">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-75"
                        style={{ color: 'var(--label-secondary)' }}
                      >
                        <FaGithub size={17} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live link`}
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-75"
                        style={{ color: 'var(--label-secondary)' }}
                      >
                        <FaExternalLinkAlt size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
