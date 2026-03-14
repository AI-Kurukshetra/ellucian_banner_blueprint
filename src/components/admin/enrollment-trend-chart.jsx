'use client'

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function EnrollmentTrendChart({ data }) {
  return (
    <div className="h-72 w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-2 font-semibold text-slate-900">Enrollment Movement</p>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 24, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" tick={{ fill: '#334155', fontSize: 12 }} />
          <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="enrolled" stroke="#0ea5e9" strokeWidth={2.2} dot={{ r: 2 }} />
          <Line type="monotone" dataKey="waitlisted" stroke="#f59e0b" strokeWidth={2.2} dot={{ r: 2 }} />
          <Line type="monotone" dataKey="dropped" stroke="#f43f5e" strokeWidth={2.2} dot={{ r: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
