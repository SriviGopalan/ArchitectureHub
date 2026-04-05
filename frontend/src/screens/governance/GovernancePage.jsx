import { ShieldCheck, AlertTriangle, CheckCircle2, Clock, TrendingUp } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import StatusBadge from '../../components/ui/StatusBadge'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#10b981'

const METRICS = [
  { label: 'Policies Active', value: '24', icon: ShieldCheck, trend: 'up', trendValue: '+2 this month', accent: ACCENT },
  { label: 'Open Violations', value: '7', icon: AlertTriangle, trend: 'down', trendValue: '-3 vs last week', accent: '#f59e0b' },
  { label: 'Reviews Passed', value: '91%', icon: CheckCircle2, trend: 'up', trendValue: '+4%', accent: '#0ea5e9' },
  { label: 'Pending Reviews', value: '5', icon: Clock, accent: '#f43f5e' },
]

const REVIEWS = [
  { id: 'ARB-041', title: 'New Payments Microservice', team: 'Payments FT', status: 'Review', date: '2026-04-03', risk: 'Medium' },
  { id: 'ARB-040', title: 'Event-Driven Migration — Orders', team: 'Orders FT', status: 'Approved', date: '2026-03-28', risk: 'Low' },
  { id: 'ARB-039', title: 'Shared Auth Library Adoption', team: 'Platform', status: 'Approved', date: '2026-03-20', risk: 'Low' },
  { id: 'ARB-038', title: 'Legacy Monolith Decomposition', team: 'Core', status: 'Review', date: '2026-03-15', risk: 'High' },
  { id: 'ARB-037', title: 'GraphQL Federation Layer', team: 'API Platform', status: 'Approved', date: '2026-03-01', risk: 'Medium' },
  { id: 'ARB-036', title: 'Multi-region DR Strategy', team: 'Infra', status: 'Deprecated', date: '2026-02-14', risk: 'High' },
]

const RISK_COLORS = {
  Low: 'text-emerald-400', Medium: 'text-amber-400', High: 'text-rose-400',
}

export default function GovernancePage() {
  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Architecture Governance"
          subtitle="Review board, compliance tracking and policy management"
          icon={ShieldCheck}
          accent={ACCENT}
        />

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        {/* ARB Table */}
        <div className="card overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Architecture Review Board (ARB)</h3>
            <button className="btn-primary text-xs">+ New Review</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-800">
                  {['ID', 'Title', 'Team', 'Status', 'Risk', 'Date'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-slate-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {REVIEWS.map(r => (
                  <tr key={r.id} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-brand-400">{r.id}</td>
                    <td className="px-4 py-3 text-slate-300">{r.title}</td>
                    <td className="px-4 py-3 text-slate-400">{r.team}</td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    <td className={`px-4 py-3 font-medium ${RISK_COLORS[r.risk]}`}>{r.risk}</td>
                    <td className="px-4 py-3 text-slate-500">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Policy health */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { label: 'Security Policies', passed: 8, total: 9 },
            { label: 'API Standards', passed: 12, total: 13 },
            { label: 'Data Governance', passed: 6, total: 7 },
          ].map(p => (
            <div key={p.label} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">{p.label}</span>
                <span className="text-xs text-slate-500">{p.passed}/{p.total}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full transition-all"
                  style={{ width: `${(p.passed / p.total) * 100}%`, backgroundColor: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.governance}
          title="Governance Agent"
          placeholder="Ask about compliance, policies, or architecture review processes."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}