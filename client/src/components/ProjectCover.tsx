import type { Project } from "@/data/content";

interface ProjectCoverProps {
  variant: Project["cover"];
  title: string;
}

const line = "var(--rule)";
const ink = "var(--ink)";
const brand = "var(--brand)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="480" height="300" fill="var(--paper-raised)" />
      <g stroke={line} strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={i * 48} y1="0" x2={i * 48} y2="300" opacity="0.55" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="480" y2={i * 50} opacity="0.55" />
        ))}
      </g>
      {children}
    </svg>
  );
}

export default function ProjectCover({ variant, title }: ProjectCoverProps) {
  if (variant === "cofre") {
    return (
      <Frame>
        <text x="28" y="40" fill={ink} opacity="0.45" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2">
          SALDO TOTAL
        </text>
        <text x="28" y="72" fill={ink} fontFamily="Instrument Serif, serif" fontSize="30">
          R$ 12.480
        </text>
        <rect x="300" y="26" width="152" height="62" fill="none" stroke={brand} strokeWidth="1.5" />
        <text x="316" y="52" fill={brand} fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
          META DO MÊS
        </text>
        <rect x="316" y="64" width="100" height="4" fill={line} />
        <rect x="316" y="64" width="68" height="4" fill={brand} />

        <g>
          {[46, 72, 58, 96, 84, 120, 104].map((height, index) => (
            <rect
              key={index}
              x={30 + index * 30}
              y={252 - height}
              width="16"
              height={height}
              fill={index === 5 ? brand : ink}
              opacity={index === 5 ? 1 : 0.18}
            />
          ))}
        </g>
        <line x1="24" y1="252" x2="456" y2="252" stroke={ink} strokeWidth="1" opacity="0.4" />
        <line x1="24" y1="120" x2="456" y2="120" stroke={line} strokeDasharray="4 4" />
        <text x="400" y="286" fill={ink} opacity="0.35" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="2">
          UI/UX · FIGMA
        </text>
        <title>{title}</title>
      </Frame>
    );
  }

  if (variant === "rotina") {
    return (
      <Frame>
        <rect x="168" y="26" width="144" height="248" rx="18" fill="var(--paper)" stroke={ink} strokeWidth="1.5" />
        <rect x="214" y="36" width="52" height="6" rx="3" fill={ink} opacity="0.25" />
        <text x="188" y="76" fill={ink} fontFamily="Instrument Serif, serif" fontSize="20">
          Hoje
        </text>
        {[
          { label: "Ler 20 min", done: true },
          { label: "Estudar React", done: true },
          { label: "Prototipar", done: false },
        ].map((task, index) => (
          <g key={task.label} transform={`translate(188, ${96 + index * 44})`}>
            <rect width="104" height="32" fill="none" stroke={line} />
            <circle cx="16" cy="16" r="6" fill={task.done ? brand : "none"} stroke={task.done ? brand : ink} strokeWidth="1.5" />
            {task.done ? (
              <path d="M13 16 l2.2 2.2 l3.6 -4" fill="none" stroke="var(--brand-ink)" strokeWidth="1.4" />
            ) : null}
            <text x="30" y="20" fill={ink} opacity={task.done ? 1 : 0.5} fontFamily="Inter, sans-serif" fontSize="9">
              {task.label}
            </text>
          </g>
        ))}
        <path d="M330 90 C 392 120, 372 210, 330 232" fill="none" stroke={brand} strokeWidth="1.2" strokeDasharray="3 4" />
        <text x="330" y="60" fill={brand} fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
          FLUXO EM 3 TOQUES
        </text>
        <text x="28" y="286" fill={ink} opacity="0.35" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="2">
          UI/UX · PROTÓTIPO
        </text>
        <title>{title}</title>
      </Frame>
    );
  }

  if (variant === "aurora") {
    return (
      <Frame>
        <rect x="36" y="30" width="408" height="240" fill="var(--paper)" stroke={ink} strokeWidth="1.5" />
        <line x1="36" y1="56" x2="444" y2="56" stroke={line} />
        <circle cx="52" cy="43" r="3" fill={ink} opacity="0.3" />
        <circle cx="64" cy="43" r="3" fill={ink} opacity="0.3" />
        <circle cx="76" cy="43" r="3" fill={ink} opacity="0.3" />
        <text x="60" y="106" fill={ink} fontFamily="Instrument Serif, serif" fontSize="34">
          Aurora
        </text>
        <text x="60" y="128" fill={ink} opacity="0.55" fontFamily="Inter, sans-serif" fontSize="10">
          Uma nova forma de começar o dia.
        </text>
        <rect x="60" y="146" width="96" height="28" fill={brand} />
        <text x="76" y="164" fill="var(--brand-ink)" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
          COMEÇAR
        </text>
        <rect x="60" y="196" width="52" height="44" fill="none" stroke={line} />
        <rect x="120" y="196" width="52" height="44" fill="none" stroke={line} />
        <rect x="180" y="196" width="52" height="44" fill="none" stroke={line} />
        <g stroke={brand} fill="none" strokeWidth="1.2">
          <circle cx="352" cy="150" r="56" />
          <circle cx="352" cy="150" r="38" opacity="0.6" />
          <circle cx="352" cy="150" r="20" opacity="0.4" />
        </g>
        <text x="60" y="258" fill={ink} opacity="0.35" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="2">
          REACT · TAILWIND CSS
        </text>
        <title>{title}</title>
      </Frame>
    );
  }

  return (
    <Frame>
      <text x="30" y="42" fill={ink} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2">
        CRIAR CONTA
      </text>
      {[0, 1].map(index => (
        <g key={index} transform={`translate(30, ${62 + index * 62})`}>
          <text fill={ink} opacity="0.55" fontFamily="Inter, sans-serif" fontSize="9" y="-6">
            {index === 0 ? "Nome completo" : "E-mail"}
          </text>
          <rect width="220" height="36" fill="var(--paper)" stroke={index === 0 ? brand : line} strokeWidth={index === 0 ? 2 : 1} />
          {index === 0 ? <rect x="-4" y="-4" width="228" height="44" fill="none" stroke={brand} strokeDasharray="3 3" opacity="0.6" /> : null}
          <text x="12" y="23" fill={ink} opacity="0.7" fontFamily="Inter, sans-serif" fontSize="10">
            {index === 0 ? "Antônio José" : "voce@email.com"}
          </text>
        </g>
      ))}
      <text x="30" y="200" fill={brand} fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
        FOCO VISÍVEL · AA
      </text>
      <rect x="30" y="212" width="120" height="34" fill={ink} />
      <text x="52" y="233" fill="var(--paper)" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
        ENVIAR
      </text>

      <g transform="translate(300, 70)">
        <circle cx="52" cy="52" r="50" fill="none" stroke={ink} opacity="0.15" />
        <circle cx="52" cy="52" r="34" fill="none" stroke={brand} strokeWidth="6" strokeDasharray="150 214" />
        <text x="34" y="58" fill={ink} fontFamily="Instrument Serif, serif" fontSize="24">
          4.8
        </text>
        <text x="20" y="122" fill={ink} opacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="1.5">
          CONTRASTE WCAG
        </text>
      </g>
      <title>{title}</title>
    </Frame>
  );
}
