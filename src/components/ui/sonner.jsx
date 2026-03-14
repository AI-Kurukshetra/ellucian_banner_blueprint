'use client'

import { Toaster as Sonner } from 'sonner'
import { CircleCheck, CircleX, Info, Loader2, TriangleAlert } from 'lucide-react'

export function Toaster(props) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheck className="size-4" />,
        error: <CircleX className="size-4" />,
        info: <Info className="size-4" />,
        warning: <TriangleAlert className="size-4" />,
        loading: <Loader2 className="size-4 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast: 'border border-slate-200 bg-white text-slate-900 shadow-lg',
          title: 'font-medium',
          description: 'text-slate-600',
        },
      }}
      {...props}
    />
  )
}
