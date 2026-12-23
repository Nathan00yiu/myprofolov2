import { Printer } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b py-20 md:py-28"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="type-heading">Experience and track record</h2>
              <p
                className="type-body mt-3 max-w-[60ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {profile.bio[0]}
              </p>
            </div>
            <div className="no-print md:col-span-4 md:flex md:justify-end">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary"
              >
                <Printer size={16} strokeWidth={1.75} />
                <span>Print or save CV</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div
              className="divide-y border-t border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              {profile.experience.map((exp) => (
                <Reveal key={exp.id}>
                  <article className="py-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3
                        className="type-body font-semibold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {exp.role}
                      </h3>
                      <span
                        className="type-sm tabular-nums font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <p
                      className="type-sm mt-1 font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      {exp.organization} · {exp.location}
                    </p>

                    <p
                      className="type-body mt-4"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {exp.summary}
                    </p>

                    <ul
                      className="mt-4 space-y-2.5 pl-5"
                      style={{ listStyleType: 'disc' }}
                    >
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="type-body"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <p
                      className="type-sm mt-5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Focus areas: {exp.focus.join(' · ')}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 md:col-span-5">
            <Reveal delayMs={80}>
              <div className="surface-card rounded-[8px] p-6">
                <h3
                  className="type-body font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Education
                </h3>
                <div
                  className="mt-4 divide-y"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {profile.education.map((edu) => (
                    <div key={edu.id} className="py-4 first:pt-0 last:pb-0">
                      <p
                        className="type-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {edu.degree}
                      </p>
                      <p
                        className="type-sm mt-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {edu.institution} · {edu.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="surface-card rounded-[8px] p-6">
                <h3
                  className="type-body font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Languages
                </h3>
                <dl
                  className="mt-4 divide-y"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {profile.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <dt
                        className="type-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {lang.name}
                      </dt>
                      <dd
                        className="type-sm m-0"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {lang.level}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
