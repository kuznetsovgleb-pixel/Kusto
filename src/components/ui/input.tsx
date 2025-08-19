import React from 'react'
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full h-10 rounded-md border border-slate-200 px-3 ${props.className||''}`} />
}
