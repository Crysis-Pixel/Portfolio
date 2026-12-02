import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from './assets/Uploads/ME.jpg';

const EDUCATION = [
  {
    institution: 'Åbo Akademi University',
    credential: 'Erasmus Mundus Joint Master’s — EDISS',
    note: 'Engineering of Data-intensive Intelligent Software Systems (Turku, Finland).',
  },
  {
    institution: 'North South University',
    credential: 'B.Sc. in Computer Science and Engineering',
    note: 'Core focus on AI, machine learning, and software systems.',
  },
  {
    institution: 'Manarat Dhaka International School & College',
    credential: 'School & College',
    note: 'Foundation in mathematics, physics, and computing.',
  },
];

const CAPABILITY_GROUPS = [
  {
    title: 'AI & Machine Learning',
    skills: ['Python', 'PyTorch', 'LightGBM', 'TensorFlow', 'Scikit-learn', 'Pandas', 'CNNs'],
  },
  {
    title: 'Full-Stack & Cloud',
    skills: ['TypeScript', 'React', 'Node.js', 'Fastify', 'Express.js', 'Flask', 'PostgreSQL', 'MongoDB', 'Docker', 'Tailwind CSS'],
  },
  {
    title: 'Games & Core Systems',
    skills: ['Unity', 'C#', 'Java', 'PHP', 'REST & SSE', 'Git'],
  },
];

function About() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--separator)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div {...reveal} className="max-w-2xl mb-14">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
            style={{ color: 'var(--apple-blue)' }}
          >
            About
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-3xl sm:text-5xl font-bold apple-display"
            style={{ color: 'var(--label-primary)' }}
          >
            Engineering across AI, cloud, and interactive worlds.
          </h2>
        </motion.div>

        {/* Apple Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Portrait + Narrative Card */}
          <motion.div
            {...reveal}
            className="lg:col-span-7 apple-card rounded-[28px] p-7 sm:p-9 flex flex-col sm:flex-row gap-7 items-start"
          >
            <img
              src={profileImage}
              alt="Md. Sakibul Alam Patwary"
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover shrink-0"
              style={{ border: '1px solid var(--separator-strong)' }}
            />
            <div className="space-y-4">
              <h3
                className="text-2xl font-bold apple-headline"
                style={{ color: 'var(--label-primary)' }}
              >
                Md. Sakibul Alam Patwary
              </h3>
              <p
                className="text-[16px] leading-relaxed"
                style={{ color: 'var(--label-secondary)' }}
              >
                I design and build end-to-end software—from probabilistic energy forecasting
                dashboards and unified cloud filesystems to deep vision models and published
                mobile games. I care deeply about clarity, reliability, and craft in every layer
                of the stack.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href="https://github.com/Crysis-Pixel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"
                >
                  <FaGithub size={15} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sakibul-alam-patwary/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"
                >
                  <FaLinkedin size={15} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            {...reveal}
            className="lg:col-span-5 apple-card rounded-[28px] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--label-tertiary)' }}
              >
                Education
              </h3>
              <div className="mt-5 space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={idx > 0 ? 'pt-5' : ''}
                    style={{
                      borderTop: idx > 0 ? '1px solid var(--separator)' : 'none',
                    }}
                  >
                    <h4
                      className="text-[16px] font-semibold"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {edu.institution}
                    </h4>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: 'var(--apple-blue)' }}
                    >
                      {edu.credential}
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: 'var(--label-secondary)' }}
                    >
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Capabilities Bento Cards */}
          {CAPABILITY_GROUPS.map((group) => (
            <motion.div
              key={group.title}
              {...reveal}
              className="lg:col-span-4 apple-card rounded-[28px] p-7"
            >
              <h3
                className="text-base font-semibold"
                style={{ color: 'var(--label-primary)' }}
              >
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--label-secondary)',
                      border: '1px solid var(--separator)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
