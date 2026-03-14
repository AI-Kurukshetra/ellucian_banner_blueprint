'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts'

const tone = ['#0ea5e9', '#14b8a6', '#f59e0b', '#f43f5e', '#6366f1', '#64748b', '#22c55e']

function normalizeStatusBreakdown(map = {}) {
  return Object.entries(map).map(([status, value], index) => ({
    status,
    value,
    color: tone[index % tone.length],
  }))
}

function normalizeGradeDistribution(map = {}) {
  const preferredOrder = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F', 'unknown']
  const rows = preferredOrder
    .filter((grade) => map[grade] !== undefined)
    .map((grade, index) => ({
      grade,
      count: map[grade],
      color: tone[index % tone.length],
    }))

  if (rows.length) return rows

  return Object.entries(map).map(([grade, count], index) => ({
    grade,
    count,
    color: tone[index % tone.length],
  }))
}

function normalizeComplianceByEntity(map = {}) {
  return Object.entries(map)
    .map(([entity, events]) => ({ entity, events }))
    .sort((a, b) => b.events - a.events)
    .slice(0, 12)
}

export function ReportsCharts({ enrollment, academic, compliance }) {
  const enrollmentPieData = normalizeStatusBreakdown(enrollment?.statusBreakdown)
  const gradeData = normalizeGradeDistribution(academic?.gradeDistribution)
  const entityData = normalizeComplianceByEntity(compliance?.byEntity)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="h-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="mb-2 font-semibold text-slate-900">Enrollment Status Mix</p>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={enrollmentPieData}
              dataKey="value"
              nameKey="status"
              innerRadius={56}
              outerRadius={96}
              paddingAngle={2}
              stroke="#ffffff"
              strokeWidth={2}
            >
              {enrollmentPieData.map((entry) => (
                <Cell key={entry.status} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="h-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="mb-2 font-semibold text-slate-900">Grade Distribution</p>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={gradeData} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="grade" tick={{ fill: '#334155', fontSize: 12 }} />
            <YAxis tick={{ fill: '#334155', fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {gradeData.map((entry) => (
                <Cell key={entry.grade} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="h-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="mb-2 font-semibold text-slate-900">Compliance Events Trend</p>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={compliance?.trend || []} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fill: '#334155', fontSize: 12 }} />
            <YAxis tick={{ fill: '#334155', fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="events" stroke="#0ea5e9" strokeWidth={2.4} dot={{ r: 2.5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="h-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-3">
        <p className="mb-2 font-semibold text-slate-900">Compliance Events by Entity</p>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart layout="vertical" data={entityData} margin={{ top: 6, right: 16, left: 60, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" tick={{ fill: '#334155', fontSize: 12 }} allowDecimals={false} />
            <YAxis type="category" dataKey="entity" tick={{ fill: '#334155', fontSize: 12 }} width={120} />
            <Tooltip />
            <Bar dataKey="events" fill="#22c55e" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
