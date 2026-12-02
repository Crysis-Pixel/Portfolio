import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const NAV_ITEMS = [
  { id: 'featured', label: 'Featured', href: '#featured' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

function Nav({ activeSection, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = ['home', 'featured', 'projects', 'about', 'contact'];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);

  const handleNavClick = (e, id, href) => {
    e.preventDefault();
    setActiveSection(id);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-3.5 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="max-w-5xl mx-auto liquid-glass rounded-full px-4 sm:px-5 h-13 flex items-center justify-between pointer-events-auto"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home', '#home')}
          className="text-[15px] font-semibold tracking-tight px-2 py-1 rounded-full transition-opacity hover:opacity-75"
          style={{ color: 'var(--label-primary)' }}
        >
          Sakibul Patwary
        </a>

        {/* Desktop Links — monochrome on Liquid Glass per HIG color.md */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className="px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--bg-tertiary)' : 'transparent',
                  color: isActive ? 'var(--label-primary)' : 'var(--label-secondary)',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Single Prominent CTA on desktop */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact', '#contact')}
            className="apple-btn-primary px-4 py-1.5 text-[13px]"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle — 44x44px hit target per HIG accessibility.md */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 -mr-1.5 flex items-center justify-center rounded-full"
          style={{ color: 'var(--label-primary)' }}
        >
          {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </nav>

      {/* Mobile Dropdown Sheet */}
      {menuOpen && (
        <div
          className="md:hidden max-w-5xl mx-auto mt-2 liquid-glass rounded-3xl p-3 pointer-events-auto"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--bg-tertiary)' : 'transparent',
                    color: isActive ? 'var(--label-primary)' : 'var(--label-secondary)',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export default Nav;
