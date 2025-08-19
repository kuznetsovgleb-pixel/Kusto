import React from 'react'

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl bg-white border border-slate-200 ${className||''}`} {...props}>{children}</div>
}
export function CardHeader({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`px-4 pt-4 ${className||''}`}>{children}</div>
}
export function CardTitle({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`text-slate-700 font-semibold ${className||''}`}>{children}</div>
}
export function CardContent({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`px-4 pb-4 ${className||''}`}>{children}</div>
}
