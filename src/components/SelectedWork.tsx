import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile, type ProjectCategory, type ProjectItem } from '../data/profile';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Vision',
  'Data & Tools',
  'Web Apps',
  'Systems & 3D',
];

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return profile.projects;
    return profile.projects.filter((project) => project.category === category);
  }, [category]);

  return (
    <section
      id="work"
      className="border-b py-20 md:py-28"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-6 lg:col-span-6">
              <h2 className="type-heading">Selected work</h2>
              <p
                className="type-body mt-3 max-w-[54ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                Production prototypes, benchmarked vision-language models, and browser-native software. Select any project to inspect its architecture and outcomes.
              </p>
            </div>

            <div className="md:col-span-6 lg:col-span-6 lg:flex lg:justify-end">
              <div
                className="inline-flex flex-wrap gap-1 rounded-[7px] border p-1 lg:flex-nowrap"
                role="tablist"
                aria-label="Filter case studies by domain"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                }}
              >
                {CATEGORIES.map((cat) => {
                  const isActive = cat === category;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(cat)}
                      className="type-sm rounded-[5px] px-3 py-1.5 font-medium whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                        transition:
                          'background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filtered.map((project, index) => {
            const isLead = category === 'All' && index < 2;
            const colClass = isLead
              ? 'md:col-span-6'
              : 'md:col-span-6 lg:col-span-4';

            return (
              <article
                key={project.id}
                className={`surface-card group flex flex-col overflow-hidden rounded-[8px] ${colClass}`}
              >
                <ProjectVisual variant={project.visual} title={project.title} />

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div>
                    <div
                      className="type-sm flex items-center justify-between gap-3"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>{project.category}</span>
                      <span className="tabular-nums font-medium" style={{ color: 'var(--text-primary)' }}>
                        {project.keyMetric.value}
                      </span>
                    </div>

                    <h3
                      className="type-body mt-2.5 font-semibold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="type-sm mt-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div
                    className="flex flex-col gap-4 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <p
                      className="type-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.stack.slice(0, isLead ? 5 : 4).join(' · ')}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="type-sm inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium cursor-pointer bg-transparent border-0 p-0"
                        style={{ color: 'var(--accent)' }}
                        aria-label={`Inspect ${project.title}`}
                      >
                        <span>View case study</span>
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </button>

                      <span
                        className="type-sm min-w-0 truncate text-right"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {project.role}
                      </span>
                    </div>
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
