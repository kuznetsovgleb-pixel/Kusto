import React from 'react'
export function Label({ className, children }: React.HTMLAttributes<HTMLLabelElement>) {
  return <label className={`block text-xs text-slate-500 mb-1 ${className||''}`}>{children}</label>
}
