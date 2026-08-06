// Iconos de línea simples (sin dependencias externas) para sustituir los emojis
// en secciones de conceptos abstractos, donde una fotografía no aporta claridad.
const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconChile(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...common} {...props}>
      <path d="M8 3c1 1.5 3 1.5 4 0" />
      <path d="M9 4c-3 1-5 5-4.5 9.5C5 18 8 21 11.5 20.5c4-.5 7-5 6.5-10C17.5 6 14 3.5 9 4z" />
    </svg>
  )
}

export function IconLeaf(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...common} {...props}>
      <path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z" />
      <path d="M5 19c2-4 5-7 9-9" />
    </svg>
  )
}

export function IconFlame(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...common} {...props}>
      <path d="M12 2c1 3-2 4-2 7a3 3 0 0 0 6 0c1 1 1.5 2.5 1.5 4a5.5 5.5 0 1 1-11 0C6.5 8 9 6 12 2z" />
    </svg>
  )
}

export function IconClock(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...common} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

export function IconShieldCheck(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...common} {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...common} {...props}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  )
}
