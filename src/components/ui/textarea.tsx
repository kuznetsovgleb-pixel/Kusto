import React from 'react'
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full min-h-[80px] rounded-md border border-slate-200 px-3 py-2 ${props.className||''}`} />
}
