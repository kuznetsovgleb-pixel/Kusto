import React from 'react'

export function Table({ className, children }: React.HTMLAttributes<HTMLTableElement>) {
  return <table className={`w-full text-sm ${className||''}`}>{children}</table>
}
export function TableHeader({ children }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className='text-left text-slate-500 bg-slate-50'>{children}</thead>
}
export function TableHead({ children }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className='px-3 py-2 font-medium'>{children}</th>
}
export function TableBody({ children }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody>{children}</tbody>
}
export function TableRow({ className, children }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={`border-t border-slate-100 ${className||''}`}>{children}</tr>
}
export function TableCell({ className, children }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={`px-3 py-2 align-top ${className||''}`}>{children}</td>
}
