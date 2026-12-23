import type { VisualVariant } from '../data/profile';

interface ProjectVisualProps {
  variant: VisualVariant;
  title: string;
}

export function ProjectVisual({ variant, title }: ProjectVisualProps) {
  return (
    <div
      className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border)',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 225"
        className="h-full w-full"
        role="img"
        aria-label={title}
        fill="none"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="var(--grid-line)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${variant})`} />

        {variant === 'vision-fusion' && (
          <g>
            <rect x="34" y="48" width="84" height="54" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <rect x="46" y="61" width="60" height="6" rx="2" fill="var(--border-strong)" />
            <rect x="46" y="74" width="42" height="5" rx="2" fill="var(--border)" />
            <rect x="34" y="122" width="84" height="54" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <rect x="46" y="135" width="54" height="6" rx="2" fill="var(--accent)" opacity="0.7" />
            <rect x="46" y="148" width="60" height="5" rx="2" fill="var(--border)" />

            <path d="M118 75 C150 75 144 112 172 112" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path d="M118 149 C150 149 144 112 172 112" stroke="var(--accent)" strokeWidth="1.5" />

            <rect x="172" y="76" width="86" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="215" cy="106" r="14" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="215" cy="106" r="5" fill="var(--accent)" />
            <rect x="191" y="130" width="48" height="5" rx="2" fill="var(--accent)" opacity="0.65" />

            <path d="M258 112 L292 112" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="292" y="58" width="74" height="108" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <rect x="304" y="76" width="50" height="14" rx="3" fill="var(--accent)" opacity="0.85" />
            <rect x="304" y="99" width="38" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="304" y="122" width="44" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="304" y="145" width="28" height="8" rx="2" fill="var(--border-strong)" />
          </g>
        )}

        {variant === 'jobsdb-intel' && (
          <g>
            <rect x="36" y="34" width="328" height="157" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <line x1="36" y1="62" x2="364" y2="62" stroke="var(--border)" />
            <rect x="52" y="44" width="90" height="8" rx="2" fill="var(--text-primary)" opacity="0.7" />
            <rect x="284" y="44" width="64" height="8" rx="2" fill="var(--accent)" opacity="0.75" />

            {[56, 86, 116, 146, 176, 206, 236, 266, 296, 326].map((x, idx) => {
              const heights = [42, 68, 54, 88, 76, 98, 62, 82, 58, 92];
              const h = heights[idx];
              const isPeak = h >= 88;
              return (
                <rect
                  key={x}
                  x={x}
                  y={166 - h}
                  width="18"
                  height={h}
                  rx="2"
                  fill={isPeak ? 'var(--accent)' : 'var(--border-strong)'}
                  opacity={isPeak ? 0.88 : 0.7}
                />
              );
            })}
            <line x1="50" y1="166" x2="352" y2="166" stroke="var(--border-strong)" />
          </g>
        )}

        {variant === 'cite-audit' && (
          <g>
            <rect x="44" y="42" width="128" height="142" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            {[62, 80, 98, 116, 134, 152].map((y, idx) => (
              <rect
                key={y}
                x="60"
                y={y}
                width={idx % 2 === 0 ? 94 : 74}
                height="6"
                rx="2"
                fill={idx === 2 ? 'var(--accent)' : 'var(--border-strong)'}
                opacity={idx === 2 ? 0.85 : 0.75}
              />
            ))}
            <path d="M172 101 L226 101" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="268" cy="74" r="22" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
            <path d="M260 74 L266 80 L277 68" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="268" cy="148" r="22" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path d="M260 148 L276 148" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="332" cy="111" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="323" y="106" width="18" height="10" rx="2" stroke="var(--accent)" strokeWidth="1.5" />
            <path d="M290 74 L318 93" stroke="var(--border-strong)" strokeWidth="1.25" />
            <path d="M290 148 L318 129" stroke="var(--border-strong)" strokeWidth="1.25" />
          </g>
        )}

        {variant === 'caltech-clip' && (
          <g>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const isActive = (row === 1 && col === 2) || (row === 2 && col === 1) || (row === 0 && col === 0) || (row === 3 && col === 3);
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={58 + col * 38}
                    y={38 + row * 38}
                    width="32"
                    height="32"
                    rx="4"
                    fill={isActive ? 'var(--accent-soft)' : 'var(--bg-surface)'}
                    stroke={isActive ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={isActive ? 1.5 : 1}
                  />
                );
              })
            )}
            <path d="M214 112 L252 112" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="252" y="54" width="100" height="116" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <line x1="270" y1="86" x2="334" y2="86" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
            <line x1="270" y1="112" x2="318" y2="112" stroke="var(--border-strong)" strokeWidth="6" strokeLinecap="round" />
            <line x1="270" y1="138" x2="304" y2="138" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {variant === 'fretboard' && (
          <g>
            <rect x="38" y="48" width="324" height="128" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            {[74, 128, 182, 236, 290, 344].map((x) => (
              <line key={x} x1={x} y1="48" x2={x} y2="176" stroke="var(--border)" strokeWidth="1.5" />
            ))}
            {[68, 86, 104, 122, 140, 158].map((y, idx) => (
              <line
                key={y}
                x1="38"
                y1={y}
                x2="362"
                y2={y}
                stroke="var(--border-strong)"
                strokeWidth={0.9 + idx * 0.25}
              />
            ))}
            <circle cx="155" cy="104" r="9" fill="var(--accent)" />
            <circle cx="209" cy="122" r="9" fill="var(--accent)" />
            <circle cx="263" cy="86" r="9" fill="var(--text-primary)" />
            <circle cx="101" cy="140" r="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          </g>
        )}

        {variant === 'ledgerflow' && (
          <g>
            <rect x="38" y="34" width="324" height="157" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <path
              d="M64 148 C108 138 128 96 174 102 C220 108 240 62 292 70 C318 74 334 54 342 48"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M64 160 C112 156 140 132 184 136 C228 140 264 114 342 104"
              stroke="var(--border-strong)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            <circle cx="174" cy="102" r="5" fill="var(--accent)" />
            <circle cx="292" cy="70" r="5" fill="var(--accent)" />
            <line x1="60" y1="168" x2="344" y2="168" stroke="var(--border)" />
          </g>
        )}

        {variant === 'runlog' && (
          <g>
            <rect x="38" y="34" width="324" height="157" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <path
              d="M78 152 C110 92 162 160 198 112 C230 68 278 132 324 72"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="78" cy="152" r="6" fill="var(--text-primary)" />
            <circle cx="198" cy="112" r="5" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2" />
            <circle cx="324" cy="72" r="7" fill="var(--accent)" />
            <path d="M56 106 L120 74 L182 88" stroke="var(--border)" strokeWidth="1" />
            <path d="M220 156 L296 148 L342 126" stroke="var(--border)" strokeWidth="1" />
          </g>
        )}

        {variant === 'gymlog' && (
          <g>
            <rect x="44" y="42" width="312" height="142" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            {[74, 108, 142].map((y, idx) => (
              <g key={y}>
                <rect x="64" y={y - 8} width="64" height="14" rx="3" fill="var(--border-strong)" opacity="0.7" />
                <rect x="148" y={y - 8} width="44" height="14" rx="3" fill={idx === 1 ? 'var(--accent)' : 'var(--bg-subtle)'} stroke="var(--border)" />
                <rect x="206" y={y - 8} width="44" height="14" rx="3" fill={idx === 0 ? 'var(--accent)' : 'var(--bg-subtle)'} stroke="var(--border)" />
                <rect x="264" y={y - 8} width="72" height="14" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" opacity={idx === 2 ? 0.55 : 0.9} />
              </g>
            ))}
          </g>
        )}

        {variant === 'shadow-citadel' && (
          <g>
            <polygon points="200,34 304,90 304,154 200,202 96,154 96,90" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <polygon points="200,34 304,90 200,138 96,90" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="200" y1="138" x2="200" y2="202" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="96" y1="90" x2="200" y2="138" stroke="var(--accent)" strokeWidth="1.25" />
            <line x1="304" y1="90" x2="200" y2="138" stroke="var(--accent)" strokeWidth="1.25" />
          </g>
        )}

        {variant === 'firmware' && (
          <g>
            <rect x="136" y="56" width="128" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="164" y="84" width="72" height="56" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
            {[74, 98, 122, 146].map((y) => (
              <g key={y}>
                <line x1="100" y1={y} x2="136" y2={y} stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="264" y1={y} x2="300" y2={y} stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            ))}
            <circle cx="200" cy="112" r="10" fill="var(--accent)" />
          </g>
        )}

        {(variant === 'scraping' || variant === 'cantonese') && (
          <g>
            <rect x="44" y="56" width="84" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <rect x="60" y="76" width="52" height="6" rx="2" fill="var(--border-strong)" />
            <rect x="60" y="94" width="44" height="6" rx="2" fill="var(--border)" />
            <rect x="60" y="112" width="50" height="6" rx="2" fill="var(--border-strong)" />
            <path d="M128 112 L162 112" stroke="var(--accent)" strokeWidth="1.75" />
            <rect x="162" y="76" width="76" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <path d="M238 112 L272 112" stroke="var(--accent)" strokeWidth="1.75" />
            <rect x="272" y="56" width="84" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <rect x="288" y="80" width="52" height="8" rx="2" fill="var(--accent)" opacity="0.85" />
            <rect x="288" y="102" width="44" height="8" rx="2" fill="var(--border-strong)" />
            <rect x="288" y="124" width="48" height="8" rx="2" fill="var(--border)" />
          </g>
        )}
      </svg>
    </div>
  );
}
