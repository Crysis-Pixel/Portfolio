import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
} from 'react-icons/fa';
import OmniDrivePreview from './OmniDrivePreview';

function ProjectSheet({ project, onClose }) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMediaIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (project.media.length > 1) {
        if (e.key === 'ArrowRight') {
          setMediaIndex((i) => (i + 1) % project.media.length);
        } else if (e.key === 'ArrowLeft') {
          setMediaIndex((i) => (i - 1 + project.media.length) % project.media.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentMedia = project?.media?.[mediaIndex];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-sheet-title"
        >
          {/* Dimmed backdrop */}
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Apple-style Sheet Container */}
          <motion.div
            className="relative w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] rounded-t-[28px] sm:rounded-[28px] overflow-hidden flex flex-col"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--separator-strong)',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.35)',
            }}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Floating Close Button — 44x44px hit target */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full liquid-glass-clear flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
            >
              <FaTimes size={16} />
            </button>

            <div className="overflow-y-auto apple-scroll">
              {/* Media Showcase */}
              <div
                className="relative w-full aspect-[16/10] overflow-hidden"
                style={{ backgroundColor: 'var(--bg-tertiary)' }}
              >
                {currentMedia?.type === 'omnidrive-preview' ? (
                  <OmniDrivePreview />
                ) : currentMedia?.type === 'video' ? (
                  <video
                    key={currentMedia.src}
                    src={currentMedia.src}
                    className="w-full h-full object-cover"
                    controls
                    muted
                    autoPlay
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    src={currentMedia?.src}
                    alt={currentMedia?.alt || project.title}
                    className="w-full h-full object-cover"
                  />
                )}

                {project.media.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setMediaIndex(
                          (i) => (i - 1 + project.media.length) % project.media.length
                        )
                      }
                      aria-label="Previous media"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full liquid-glass-clear flex items-center justify-center cursor-pointer"
                    >
                      <FaChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setMediaIndex((i) => (i + 1) % project.media.length)
                      }
                      aria-label="Next media"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full liquid-glass-clear flex items-center justify-center cursor-pointer"
                    >
                      <FaChevronRight size={14} />
                    </button>

                    {/* Page Control Dots (HIG page-controls.md) */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-clear">
                      {project.media.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMediaIndex(idx)}
                          aria-label={`View slide ${idx + 1} of ${project.media.length}`}
                          className="w-2 h-2 rounded-full transition-opacity cursor-pointer"
                          style={{
                            backgroundColor: '#ffffff',
                            opacity: idx === mediaIndex ? 1 : 0.4,
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--apple-blue)' }}
                  >
                    {project.eyebrow}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    {project.logo && (
                      <img src={project.logo} alt="" className="w-8 h-8 rounded-lg" />
                    )}
                    <h3
                      id="project-sheet-title"
                      className="text-2xl sm:text-3xl font-bold apple-headline"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <p
                    className="mt-2 text-base sm:text-[17px]"
                    style={{ color: 'var(--label-secondary)' }}
                  >
                    {project.summary}
                  </p>
                </div>

                {/* Key Metrics */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl p-4"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--separator)',
                        }}
                      >
                        <div
                          className="text-xl sm:text-2xl font-bold apple-headline"
                          style={{ color: 'var(--label-primary)' }}
                        >
                          {metric.value}
                        </div>
                        <div
                          className="text-xs font-medium mt-0.5"
                          style={{ color: 'var(--label-secondary)' }}
                        >
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Engineering Highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <div>
                    <h4
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: 'var(--label-tertiary)' }}
                    >
                      Key Engineering Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[15px]"
                          style={{ color: 'var(--label-primary)' }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: 'var(--apple-blue)' }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h4
                    className="text-xs font-semibold uppercase tracking-wider mb-2.5"
                    style={{ color: 'var(--label-tertiary)' }}
                  >
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--label-secondary)',
                          border: '1px solid var(--separator)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div
                  className="pt-4 flex flex-wrap gap-3"
                  style={{ borderTop: '1px solid var(--separator)' }}
                >
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                    >
                      <FaExternalLinkAlt size={13} />
                      {project.liveLabel || 'Open Live Project'}
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                    >
                      <FaGithub size={15} />
                      View Source on GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectSheet;
