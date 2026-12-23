import { useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.56)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="drawer-panel flex h-full w-full max-w-[680px] flex-col overflow-y-auto border-l"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b px-6 py-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
          }}
        >
          <span className="type-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            {project.category} · {project.role}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="flex h-9 w-9 items-center justify-center rounded-[6px] border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <ProjectVisual variant={project.visual} title={project.title} />

        <div className="flex flex-1 flex-col gap-8 p-6 md:p-8">
          <div>
            <h2 id="case-study-drawer-title" className="type-heading">
              {project.title}
            </h2>
            <p className="type-body mt-2.5" style={{ color: 'var(--text-secondary)' }}>
              {project.subtitle}
            </p>
          </div>

          <div
            className="flex items-baseline justify-between gap-4 border-y py-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <span
                className="tabular-nums font-semibold"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-heading)',
                  color: 'var(--text-primary)',
                }}
              >
                {project.keyMetric.value}
              </span>
              <span className="type-sm ml-2.5" style={{ color: 'var(--text-secondary)' }}>
                {project.keyMetric.label}
              </span>
            </div>
            <span className="type-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {project.language}
            </span>
          </div>

          <div>
            <h3
              className="type-body font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Problem statement
            </h3>
            <p className="type-body mt-2" style={{ color: 'var(--text-secondary)' }}>
              {project.problem}
            </p>
          </div>

          <div>
            <h3
              className="type-body font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              System architecture
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {project.pipeline.map((step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span
                    className="type-sm rounded-[5px] border px-3 py-1.5 font-medium"
                    style={{
                      backgroundColor:
                        index === project.pipeline.length - 1
                          ? 'var(--accent-soft)'
                          : 'var(--bg-canvas)',
                      borderColor:
                        index === project.pipeline.length - 1
                          ? 'var(--accent)'
                          : 'var(--border)',
                      color:
                        index === project.pipeline.length - 1
                          ? 'var(--accent)'
                          : 'var(--text-primary)',
                    }}
                  >
                    {step}
                  </span>
                  {index < project.pipeline.length - 1 && (
                    <ArrowRight size={14} style={{ color: 'var(--text-secondary)' }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              className="type-body font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Key outcomes
            </h3>
            <ul className="mt-3 space-y-2.5 pl-5" style={{ listStyleType: 'disc' }}>
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="type-body"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="type-body font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Technical specifications
            </h3>
            <dl
              className="mt-3 divide-y border-y"
              style={{ borderColor: 'var(--border)' }}
            >
              {project.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12"
                >
                  <dt
                    className="type-sm font-medium sm:col-span-4"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {spec.label}
                  </dt>
                  <dd
                    className="type-sm m-0 sm:col-span-8"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3
              className="type-body font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Technologies used
            </h3>
            <p className="type-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
              {project.stack.join(' · ')}
            </p>
          </div>

          <div
            className="mt-auto flex flex-wrap gap-3 border-t pt-6"
            style={{ borderColor: 'var(--border)' }}
          >
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={16} strokeWidth={1.75} />
                <span>Open live demo</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.demoUrl ? 'btn-secondary' : 'btn-primary'}
              >
                <Github size={16} strokeWidth={1.75} />
                <span>View repository</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
