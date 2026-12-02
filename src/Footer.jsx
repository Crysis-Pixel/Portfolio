import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer
      className="py-10 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--separator)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs" style={{ color: 'var(--label-tertiary)' }}>
          © {new Date().getFullYear()} Md. Sakibul Alam Patwary. Crafted with clarity and restraint.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Crysis-Pixel"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--label-secondary)' }}
          >
            <FaGithub size={14} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sakibul-alam-patwary/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--label-secondary)' }}
          >
            <FaLinkedin size={14} />
            LinkedIn
          </a>
          <a
            href="mailto:sakibul.patwary@northsouth.edu"
            aria-label="Email"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--label-secondary)' }}
          >
            <FaEnvelope size={13} />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
