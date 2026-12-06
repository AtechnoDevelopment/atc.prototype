const VARIANTS = {
  primary: 'border-ink bg-orange text-ink shadow-[5px_5px_0_0_#141c3a] hover:bg-yellow',
  secondary: 'border-indigo bg-white text-indigo shadow-[5px_5px_0_0_#2e3b96] hover:bg-indigo-tint',
  outline: 'border-indigo bg-transparent text-indigo shadow-[5px_5px_0_0_#2e3b96] hover:bg-indigo-tint',
  yellow: 'border-ink bg-yellow text-ink shadow-[5px_5px_0_0_#141c3a] hover:bg-white',
  white: 'border-indigo bg-white text-indigo shadow-[5px_5px_0_0_#2e3b96] hover:bg-yellow',
}

export default function Button({ href, variant = 'primary', small = false, external = false, className = '', children, ...props }) {
  const base = [
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-[3px] font-extrabold',
    'transition-[transform,box-shadow,background-color] duration-150',
    'hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none',
    small ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-base',
    VARIANTS[variant],
    className,
  ].join(' ')

  if (!href) return <button type="button" className={base} {...props}>{children}</button>
  return (
    <a href={href} className={base} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
    </a>
  )
}
