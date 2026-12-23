import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <footer
      id="contact"
      className="py-16 md:py-24"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="type-heading">Start a conversation</h2>
            <p
              className="type-body mt-3 max-w-[54ch]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Open to research collaborations, applied machine learning roles, and front-end engineering projects based in {profile.location} or remote.
            </p>

            <div className="no-print mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-primary"
                aria-label={`Copy email address ${profile.email}`}
              >
                {copied ? <Check size={16} strokeWidth={2} /> : <Copy size={16} strokeWidth={1.75} />}
                <span>{copied ? 'Email copied' : `Copy ${profile.email}`}</span>
              </button>

              <a href={`mailto:${profile.email}`} className="btn-secondary">
                <Mail size={16} strokeWidth={1.75} />
                <span>Open mail client</span>
              </a>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-5">
            <div>
              <h3
                className="type-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Channels
              </h3>
              <ul className="mt-3 space-y-2.5 p-0" style={{ listStyle: 'none' }}>
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-sm inline-flex items-center gap-2 no-underline"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Github size={15} strokeWidth={1.75} />
                    <span>github.com/{profile.githubUsername}</span>
                  </a>
                </li>
                {profile.linkedinUrl && (
                  <li>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-sm inline-flex items-center gap-2 no-underline"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Linkedin size={15} strokeWidth={1.75} />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={profile.phoneHref}
                    className="type-sm inline-flex items-center gap-2 no-underline"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Phone size={15} strokeWidth={1.75} />
                    <span className="tabular-nums">{profile.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3
                className="type-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Current status
              </h3>
              <div className="mt-3 flex items-start gap-2">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--status-ok)' }}
                  aria-hidden="true"
                />
                <span className="type-sm" style={{ color: 'var(--text-secondary)' }}>
                  {profile.availabilityLabel}
                </span>
              </div>
              <p className="type-sm mt-2.5" style={{ color: 'var(--text-secondary)' }}>
                {profile.location} · {profile.timezone}
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="type-sm" style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

          <nav aria-label="Footer navigation" className="no-print flex flex-wrap gap-x-4 gap-y-2 sm:gap-6">
            <a href="#overview" className="type-sm whitespace-nowrap no-underline" style={{ color: 'var(--text-secondary)' }}>
              Overview
            </a>
            <a href="#work" className="type-sm whitespace-nowrap no-underline" style={{ color: 'var(--text-secondary)' }}>
              Selected Work
            </a>
            <a href="#experience" className="type-sm whitespace-nowrap no-underline" style={{ color: 'var(--text-secondary)' }}>
              Experience
            </a>
            <a href="#capabilities" className="type-sm whitespace-nowrap no-underline" style={{ color: 'var(--text-secondary)' }}>
              Capabilities
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
