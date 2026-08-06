// Elemento de firma visual: una doble hélice de ADN construida con "eslabones" de chile,
// que representa literalmente el nombre de la marca (ADN de la Salsa) y conecta las secciones.
export default function DnaThread({ flip = false, className = '' }) {
  const rungs = Array.from({ length: 7 })
  return (
    <svg
      className={`dna-thread ${className}`}
      viewBox="0 0 120 640"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M20 0 C 100 80, 20 160, 100 240 C 20 320, 100 400, 20 480 C 100 560, 20 600, 20 640"
        fill="none"
        stroke="var(--rojo-vivo)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M100 0 C 20 80, 100 160, 20 240 C 100 320, 20 400, 100 480 C 20 560, 100 600, 100 640"
        fill="none"
        stroke="var(--verde-olivo)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {rungs.map((_, i) => {
        const y = 40 + i * 88
        return (
          <line
            key={i}
            x1={20 + (i % 2 === 0 ? 0 : 80)}
            y1={y}
            x2={100 - (i % 2 === 0 ? 0 : 80)}
            y2={y}
            stroke="var(--dorado)"
            strokeWidth="3"
            opacity="0.6"
          />
        )
      })}
    </svg>
  )
}
