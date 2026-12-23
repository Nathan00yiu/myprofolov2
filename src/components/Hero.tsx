import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

type TrackKey = 'vision' | 'data' | 'web';

const TRACKS: {
  key: TrackKey;
  label: string;
  title: string;
  summary: string;
  spec: string;
  nodes: string[];
  projectId: string;
}[] = [
  {
    key: 'vision',
    label: 'Multimodal AI',
    title: 'Vision-language fusion pipelines',
    summary:
      'OpenCLIP and DINOv2 classification workflows evaluated across Caltech-101 and MVTec, packaged in Docker with CI/CD and Hugging Face Spaces.',
    spec: 'PyTorch, OpenCLIP, DINOv2, LDA',
    nodes: ['Image Input', 'CLIP + DINOv2', 'Fusion Head', 'Eval & HF Space'],
    projectId: 'vision-language-fusion',
  },
  {
    key: 'data',
    label: 'Data intelligence',
    title: 'Browser-native SQLite analytics',
    summary:
      'Normalized 112,410 Hong Kong job records into a queryable sql.js explorer and built automated citation audits against OpenAlex and CrossRef.',
    spec: 'Python, SQLite, sql.js, OpenAlex',
    nodes: ['Raw Sources', 'Normalization', 'SQLite Engine', 'Interactive UI'],
    projectId: 'jobsdb-fulldata-category',
  },
  {
    key: 'web',
    label: 'Web & systems',
    title: 'Modular apps, PWA, and embedded C++',
    summary:
      'Offline-ready PWAs with Web Audio synthesis and Drive API sync, Three.js 3D combat RPGs, and ATmega328P microcontroller control firmware.',
    spec: 'TypeScript, ES Modules, Three.js, C/C++',
    nodes: ['Data Layer', 'Core Engine', 'SVG / 3D / Audio', 'Web & iOS'],
    projectId: 'fretboard-studio',
  },
];

interface HeroProps {
  onSelectProject: (projectId: string) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const [activeTrack, setActiveTrack] = useState<TrackKey>('vision');
  const track = TRACKS.find((t) => t.key === activeTrack) ?? TRACKS[0];

  return (
    <section
      id="overview"
      className="hero-backdrop -mt-[68px] border-b pt-[124px] pb-16 md:pt-[152px] md:pb-24"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-11 lg:col-span-10">
            <h1 className="type-hero">{profile.heroHeadline}</h1>
          </div>

          <div className="md:col-span-8 lg:col-span-7">
            <p className="type-body max-w-[60ch]" style={{ color: 'var(--text-secondary)' }}>
              {profile.heroSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end lg:col-span-5">
            <a href="#work" className="btn-primary">
              <span>Selected work</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact
            </a>
          </div>
        </div>

        {/* Wide Interactive Architectural Systems Stage */}
        <div
          className="surface-card mt-12 overflow-hidden rounded-[8px] md:mt-16"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div
            className="grid grid-cols-1 border-b md:grid-cols-12"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="flex flex-wrap items-center gap-1 p-2 md:col-span-8"
              role="tablist"
              aria-label="Engineering focus areas"
            >
              {TRACKS.map((item) => {
                const isSelected = item.key === activeTrack;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTrack(item.key)}
                    className="type-sm rounded-[5px] px-3.5 py-2 font-medium cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-subtle)' : 'transparent',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                      transition:
                        'background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center justify-end px-5 md:col-span-4 md:flex">
              <button
                type="button"
                onClick={() => onSelectProject(track.projectId)}
                className="type-sm inline-flex items-center gap-1.5 font-medium cursor-pointer bg-transparent border-0 p-0"
                style={{ color: 'var(--accent)' }}
              >
                <span>Inspect case study</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div
            className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8"
            role="tabpanel"
          >
            <div className="flex flex-col justify-between gap-4 md:col-span-5">
              <div>
                <h2
                  className="type-body font-semibold"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {track.title}
                </h2>
                <p className="type-sm mt-2 max-w-[46ch]" style={{ color: 'var(--text-secondary)' }}>
                  {track.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <span className="type-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {track.spec}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(track.projectId)}
                  className="type-sm inline-flex items-center gap-1 font-medium md:hidden cursor-pointer bg-transparent border-0 p-0 shrink-0"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>Details</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="flex items-center md:col-span-7">
              <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
                {track.nodes.map((node, index) => (
                  <div
                    key={node}
                    className="relative flex min-w-0 flex-col justify-between rounded-[6px] border p-3.5"
                    style={{
                      borderColor: index === track.nodes.length - 1 ? 'var(--accent)' : 'var(--border)',
                      backgroundColor:
                        index === track.nodes.length - 1 ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                    }}
                  >
                    <span
                      className="type-sm tabular-nums font-medium"
                      style={{
                        color: index === track.nodes.length - 1 ? 'var(--accent)' : 'var(--text-secondary)',
                      }}
                    >
                      {index + 1}
                    </span>
                    <span
                      className="type-sm mt-5 break-words font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {node}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-px border-t md:grid-cols-4"
            style={{
              backgroundColor: 'var(--border)',
              borderColor: 'var(--border)',
            }}
          >
            {profile.heroMetrics.map((metric) => (
              <div
                key={metric.id}
                className="px-6 py-5"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
              >
                <div
                  className="tabular-nums font-semibold tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-heading)',
                    lineHeight: 1.1,
                    color: 'var(--text-primary)',
                  }}
                >
                  {metric.value}
                </div>
                <div className="type-sm mt-1.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                  {metric.label}
                </div>
                <div className="type-sm" style={{ color: 'var(--text-secondary)' }}>
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
