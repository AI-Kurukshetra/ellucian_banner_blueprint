import { Sparkles } from 'lucide-react'

export function AiAdvisorCard({ insights = [] }) {
  return (
    <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-cyan-100 p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <Sparkles className="size-5 text-sky-700" />
        <h3 className="font-[family-name:var(--font-display)] text-xl text-sky-900">AI Academic Advisor</h3>
      </div>
      <p className="mt-2 text-sm text-sky-900/80">Actionable signals generated from your attendance, GPA trend, and payment timeline.</p>

      <ul className="mt-4 space-y-3">
        {insights.length ? (
          insights.map((insight) => (
            <li key={insight} className="rounded-xl border border-sky-200/70 bg-white/80 px-3 py-2 text-sm text-slate-700">
              {insight}
            </li>
          ))
        ) : (
          <li className="rounded-xl border border-sky-200/70 bg-white/80 px-3 py-2 text-sm text-slate-700">No insights available yet.</li>
        )}
      </ul>
    </section>
  )
}
