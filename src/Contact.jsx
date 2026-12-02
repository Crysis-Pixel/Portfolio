import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

function Contact() {
  const [formStatus, setFormStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const prefersReducedMotion = useReducedMotion();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus(null);

    const googleFormUrl =
      'https://docs.google.com/forms/u/0/d/e/1FAIpQLSfprjptM-FHL-l3RS1LjqOqy8fh8wNGzFHwFjskGbNUeCVbMA/formResponse';
    const formDataObj = new FormData();
    formDataObj.append('entry.2005620554', formData.name);
    formDataObj.append('entry.1045781291', formData.email);
    formDataObj.append('entry.1166974658', formData.message);

    try {
      await fetch(googleFormUrl, {
        method: 'POST',
        body: formDataObj,
        mode: 'no-cors',
      });
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setFormStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--separator)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Intro */}
          <motion.div
            className="lg:col-span-5 space-y-5"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
          >
            <p
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
              style={{ color: 'var(--apple-blue)' }}
            >
              Contact
            </p>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-5xl font-bold apple-display"
              style={{ color: 'var(--label-primary)' }}
            >
              Let’s build something meaningful.
            </h2>
            <p
              className="text-[16px] leading-relaxed"
              style={{ color: 'var(--label-secondary)' }}
            >
              Open to software engineering roles, AI/ML collaborations, and ambitious product
              builds. Send a note directly or connect via email, GitHub, or LinkedIn.
            </p>

            <div className="pt-2 space-y-2.5">
              <a
                href="mailto:sakibul.patwary@northsouth.edu"
                className="flex items-center gap-3 text-sm font-medium hover:underline"
                style={{ color: 'var(--label-primary)' }}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--bg-tertiary)' }}
                >
                  <FaEnvelope size={14} />
                </span>
                sakibul.patwary@northsouth.edu
              </a>
              <a
                href="https://github.com/Crysis-Pixel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium hover:underline"
                style={{ color: 'var(--label-primary)' }}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--bg-tertiary)' }}
                >
                  <FaGithub size={15} />
                </span>
                github.com/Crysis-Pixel
              </a>
              <a
                href="https://www.linkedin.com/in/sakibul-alam-patwary/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium hover:underline"
                style={{ color: 'var(--label-primary)' }}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--bg-tertiary)' }}
                >
                  <FaLinkedin size={15} />
                </span>
                linkedin.com/in/sakibul-alam-patwary
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Apple Grouped Form */}
          <motion.div
            className="lg:col-span-7 apple-card-elevated rounded-[28px] p-7 sm:p-9"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: 0.05 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--label-secondary)' }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-2xl text-[15px] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--label-primary)',
                    border: '1px solid var(--separator-strong)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--label-secondary)' }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-2xl text-[15px] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--label-primary)',
                    border: '1px solid var(--separator-strong)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--label-secondary)' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-2xl text-[15px] resize-y transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--label-primary)',
                    border: '1px solid var(--separator-strong)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="apple-btn-primary w-full py-3.5 text-[15px] cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {formStatus === 'success' && (
              <p
                role="status"
                className="mt-4 text-sm font-medium text-center"
                style={{ color: 'var(--apple-green)' }}
              >
                Message sent. Thank you for reaching out.
              </p>
            )}
            {formStatus === 'error' && (
              <p
                role="alert"
                className="mt-4 text-sm font-medium text-center"
                style={{ color: 'var(--apple-orange)' }}
              >
                Something went wrong. Please try again or email directly.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
