import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolioData.js';
import { GitHubMark, LinkedInMark } from './BrandIcons.jsx';
import SectionHeading from './SectionHeading.jsx';

const initialForm = { name: '', email: '', subject: '', message: '', _honey: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters about your role or inquiry.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.type === 'sending') return;

    // Honeypot spam trap
    if (form._honey) {
      setStatus({ type: 'success', message: 'Thank you for reaching out.' });
      return;
    }

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before sending.' });
      return;
    }

    setErrors({});
    setStatus({ type: 'sending', message: 'Sending your message…' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
          _captcha: 'false',
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Unable to send message right now.');
      }
      setStatus({
        type: 'success',
        message: 'Message sent successfully. Thank you—I will get back to you soon.',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message: `Could not send through the form right now. Please email ${profile.email} directly.`,
      });
    }
  };

  return (
    <section className="section container" id="contact" aria-labelledby="contact-heading">
      <SectionHeading
        id="contact-heading"
        kicker="05 / CONTACT"
        title="Let's work"
        accent="together."
        subtitle="Open to Java Developer, Spring Boot, React, and Full Stack Software Engineer roles. Reach out directly or send a message below."
      />

      <div className="contact-grid">
        <form
          className="contact-form surface-card"
          action={`https://formsubmit.co/${profile.email}`}
          method="POST"
          noValidate
          onSubmit={handleSubmit}
          data-reveal="true"
        >
          {/* Honeypot field for spam bots */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-honey">Leave this field empty</label>
            <input
              id="contact-honey"
              name="_honey"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form._honey}
              onChange={handleChange}
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name ? (
                <span id="contact-name-error" className="field-error" role="alert">
                  {errors.name}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email ? (
                <span id="contact-email-error" className="field-error" role="alert">
                  {errors.email}
                </span>
              ) : null}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Role opportunity, project inquiry, or hello"
              value={form.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              required
            />
            {errors.subject ? (
              <span id="contact-subject-error" className="field-error" role="alert">
                {errors.subject}
              </span>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Share a bit about the role, team, or project."
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
            />
            {errors.message ? (
              <span id="contact-message-error" className="field-error" role="alert">
                {errors.message}
              </span>
            ) : null}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={status.type === 'sending'}>
              <Send size={15} />
              {status.type === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
            <span className="form-note">Delivered securely via FormSubmit—no credentials in frontend code.</span>
          </div>

          {status.type !== 'idle' ? (
            <p
              className={`form-status is-${status.type}`}
              role={status.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}
        </form>

        <aside className="contact-aside surface-card" data-reveal="true">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to opportunities</span>
          </div>

          <h3>Direct Channels</h3>
          <p className="body-text">
            Prefer email or LinkedIn? Feel free to connect directly for interviews or engineering discussions.
          </p>

          <div className="contact-channel-list">
            <button type="button" className="channel-card" onClick={handleCopyEmail}>
              <span className="channel-icon" aria-hidden="true">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </span>
              <span className="channel-copy">
                <small>{copied ? 'Copied to clipboard' : 'Email'}</small>
                <strong>{profile.email}</strong>
              </span>
            </button>

            <a className="channel-card" href={`mailto:${profile.email}`}>
              <span className="channel-icon" aria-hidden="true">
                <Mail size={16} />
              </span>
              <span className="channel-copy">
                <small>Mail client</small>
                <strong>Send direct email</strong>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a className="channel-card" href={`tel:${profile.mobile}`}>
              <span className="channel-icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              <span className="channel-copy">
                <small>Phone</small>
                <strong>{profile.mobile}</strong>
              </span>
            </a>

            <a className="channel-card" href={profile.github} target="_blank" rel="noreferrer">
              <span className="channel-icon" aria-hidden="true">
                <GitHubMark size={16} />
              </span>
              <span className="channel-copy">
                <small>GitHub</small>
                <strong>@{profile.githubHandle}</strong>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a className="channel-card" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="channel-icon" aria-hidden="true">
                <LinkedInMark size={16} />
              </span>
              <span className="channel-copy">
                <small>LinkedIn</small>
                <strong>{profile.name}</strong>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <a
            className="btn btn-secondary contact-resume-btn"
            href={profile.resumeUrl}
            download={profile.resumeFilename}
          >
            <Download size={15} />
            Download Resume (PDF)
          </a>
        </aside>
      </div>
    </section>
  );
}
