import { Cpu, Eye, Globe, Layers, Terminal } from 'lucide-react';
import { profile, type CapabilityPillar } from '../data/profile';
import { Reveal } from './Reveal';

function renderPillarIcon(icon: CapabilityPillar['icon']) {
  const props = { size: 19, strokeWidth: 1.75 };
  switch (icon) {
    case 'vision':
      return <Eye {...props} />;
    case 'frameworks':
      return <Layers {...props} />;
    case 'web':
      return <Globe {...props} />;
    case 'devops':
      return <Terminal {...props} />;
    case 'hardware':
      return <Cpu {...props} />;
  }
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-b py-20 md:py-28"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="type-heading">Core capabilities</h2>
              <p
                className="type-body mt-3 max-w-[60ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                Domain-grouped technical expertise spanning multimodal machine learning, browser-native engineering, deployment infrastructure, and embedded control.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {profile.capabilities.map((pillar, index) => {
            const spanClass =
              pillar.colSpan === 'wide'
                ? 'md:col-span-7'
                : pillar.colSpan === 'narrow'
                  ? 'md:col-span-5'
                  : 'md:col-span-4';

            return (
              <Reveal key={pillar.id} delayMs={index * 45} className={spanClass}>
                <article className="surface-card flex h-full flex-col rounded-[8px] p-6 md:p-7">
                  <div>
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-[6px] border"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--accent)',
                      }}
                      aria-hidden="true"
                    >
                      {renderPillarIcon(pillar.icon)}
                    </div>

                    <h3
                      className="type-body mt-5 font-semibold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`type-sm mt-2 ${
                        pillar.colSpan === 'third' ? 'md:min-h-[4.2rem]' : 'md:min-h-[2.85rem]'
                      }`}
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  <ul
                    className={`mt-5 grid gap-x-4 gap-y-2 border-t pt-5 ${
                      pillar.colSpan === 'wide' ? 'sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                    style={{ borderColor: 'var(--border)', listStyle: 'none', marginBottom: 0, paddingLeft: 0 }}
                  >
                    {pillar.skills.map((skill) => (
                      <li
                        key={skill}
                        className="type-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
