const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Icon({ className = 'size-6', children, ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" {...stroke} {...props}>
      {children}
    </svg>
  )
}

export function BookOpen(props) {
  return (
    <Icon {...props}>
      <path d="M2 4h5a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-5a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h6z" />
    </Icon>
  )
}

export function Calculator(props) {
  return (
    <Icon {...props}>
      <rect x="4" y="2" width="16" height="20" rx="3" />
      <path d="M8 6h8" />
      <path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4" />
    </Icon>
  )
}

export function Flask(props) {
  return (
    <Icon {...props}>
      <path d="M9 3h6" />
      <path d="M10 3v6.2L4.7 18a2 2 0 0 0 1.7 3h11.2a2 2 0 0 0 1.7-3L14 9.2V3" />
      <path d="M7.5 15h9" />
    </Icon>
  )
}

export function Globe(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </Icon>
  )
}

export function GraduationCap(props) {
  return (
    <Icon {...props}>
      <path d="M22 9.5 12 4.5 2 9.5l10 5 10-5z" />
      <path d="M6 11.8V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.2" />
      <path d="M22 9.5V15" />
    </Icon>
  )
}

export function Star(props) {
  return (
    <Icon {...props}>
      <path d="m12 3 2.6 5.5 5.9.8-4.3 4.2 1 6-5.2-2.8-5.2 2.8 1-6L3.5 9.3l5.9-.8z" />
    </Icon>
  )
}

export function Pencil(props) {
  return (
    <Icon {...props}>
      <path d="M12 20h9" />
      <path d="M16.6 3.4a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
      <path d="m15 5 3 3" />
    </Icon>
  )
}

export function Sparkles(props) {
  return (
    <Icon {...props}>
      <path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" />
      <path d="M19 14.5 20 17l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
      <path d="M5 2.5 5.7 4.3 7.5 5l-1.8.7L5 7.5 4.3 5.7 2.5 5l1.8-.7z" />
    </Icon>
  )
}

export function MapPin(props) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </Icon>
  )
}

export function Mail(props) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3.5 7 7.4 5.2a2 2 0 0 0 2.2 0L20.5 7" />
    </Icon>
  )
}

export function Phone(props) {
  return (
    <Icon {...props}>
      <path d="M6.6 3h3l1.5 4.5-2.1 1.4a12 12 0 0 0 6.1 6.1l1.4-2.1L21 14.4v3a2.6 2.6 0 0 1-2.9 2.6A16.5 16.5 0 0 1 4 5.9 2.6 2.6 0 0 1 6.6 3z" />
    </Icon>
  )
}

export function Search(props) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </Icon>
  )
}

export function ArrowRight(props) {
  return (
    <Icon {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Icon>
  )
}

export function Check(props) {
  return (
    <Icon {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </Icon>
  )
}

export function Facebook(props) {
  return (
    <Icon {...props}>
      <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l.8-4H12V7.5A1.5 1.5 0 0 1 13.5 6H15z" />
    </Icon>
  )
}

export function Play(props) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10.5 9 4.5 3-4.5 3z" />
    </Icon>
  )
}

export function Target(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </Icon>
  )
}

export function Eye(props) {
  return (
    <Icon {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

export function Award(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8.5" r="5" />
      <path d="m8.5 12.7-1.5 8 5-2.8 5 2.8-1.5-8" />
    </Icon>
  )
}

export function Lightbulb(props) {
  return (
    <Icon {...props}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.4.9 1.1.9 1.8V18h5.4v-2.4c0-.7.3-1.4.9-1.8A6 6 0 0 0 12 3z" />
    </Icon>
  )
}

export function Users(props) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.7a3.5 3.5 0 0 1 0 6.6" />
      <path d="M17.8 14.2A6.5 6.5 0 0 1 21.5 20" />
    </Icon>
  )
}

export function Sprout(props) {
  return (
    <Icon {...props}>
      <path d="M12 21v-8" />
      <path d="M12 14c0-4 3-7 7-7 0 4-3 7-7 7z" />
      <path d="M12 12C12 8.5 9.5 6 6 6c0 3.5 2.5 6 6 6z" />
    </Icon>
  )
}

export function Key(props) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="4.5" />
      <path d="m11.2 11.2 8.3 8.3" />
      <path d="m16.5 16.5 2-2" />
      <path d="m14 14 2-2" />
    </Icon>
  )
}

export function ShieldCheck(props) {
  return (
    <Icon {...props}>
      <path d="m12 3 7 3v5c0 4.6-3 8.1-7 10-4-1.9-7-5.4-7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}

export function InfinitySymbol(props) {
  return (
    <Icon {...props}>
      <path d="M6.5 9a3.5 3.5 0 1 0 0 6c1.4 0 2.4-1 5.5-4 2.6-2.5 3.6-3.5 5.5-3.5a3.5 3.5 0 1 1 0 7c-1.9 0-2.9-1-5.5-3.5-3.1-3-4.1-4-5.5-4z" />
    </Icon>
  )
}

export function Stairs(props) {
  return (
    <Icon {...props}>
      <path d="M3 21h5v-5h5v-5h5V6h3" />
      <path d="M16 3h5v3" />
    </Icon>
  )
}

export function Volume2(props) {
  return (
    <Icon {...props}>
      <path d="M4 9v6h3l5 4V5L7 9z" />
      <path d="M16 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
    </Icon>
  )
}

export function VolumeX(props) {
  return (
    <Icon {...props}>
      <path d="M4 9v6h3l5 4V5L7 9z" />
      <path d="m16 9 5 6" />
      <path d="m21 9-5 6" />
    </Icon>
  )
}

export const PROGRAM_ICONS = {
  book: BookOpen,
  calculator: Calculator,
  flask: Flask,
  globe: Globe,
  cap: GraduationCap,
}
