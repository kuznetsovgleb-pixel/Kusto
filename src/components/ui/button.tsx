import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'outline' | 'default' }
export function Button({ className, children, variant='default', ...props }: Props) {
  const base = 'rounded-2xl px-3 py-2 text-sm font-medium transition border';
  const styles = variant==='outline'
    ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
    : 'bg-[var(--brand-accent)] text-white border-transparent hover:opacity-90';
  return <button className={`${base} ${styles} ${className||''}`} {...props}>{children}</button>
}
