import { useState } from 'react'
import { BookOpen, Activity, AlertOctagon, GitBranch, Search } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import StatusBadge from '../../components/ui/StatusBadge'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import SearchBar from '../../components/ui/SearchBar'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#0ea5e9'

const METRICS = [
  { label: 'Total APIs', value: '142', icon: BookOpen, accent: ACCENT },
  { label: 'Active APIs', value: '118', icon: Activity, trend: 'up', trendValue: '+6', accent: '#10b981' },
  { label: 'Deprecated', value: '19', icon: AlertOctagon, accent: '#f59e0b' },
  { label: 'Versions Tracked', value: '287', icon: GitBranch, accent: '#8b5cf6' },
]

const APIS = [
  { name: 'Payment Gateway API', owner: 'Payments FT', version: 'v3.2', status: 'Stable', type: 'REST', spec: '#' },
  { name: 'User Profile Service', owner: 'Identity FT', version: 'v2.0', status: 'Stable', type: 'REST', spec: '#' },
  { name: 'Order Management API', owner: 'Orders FT', version: 'v1.5', status: 'Beta', type: 'REST', spec: '#' },
  { name: 'Product Catalog GraphQL', owner: 'Catalogue FT', version: 'v1.0', status: 'Beta', type: 'GraphQL', spec: '#' },
  { name: 'Notification Service', owner: 'Platform', version: 'v2.1', status: 'Stable', type: 'REST', spec: '#' },
  { name: 'Analytics Events API', owner: 'Data FT', version: 'v4.0', status: 'Stable', type: 'AsyncAPI', spec: '#' },
  { name: 'Inventory Service', owner: 'Logistics FT', version: 'v1.2', status: 'Stable', type: 'gRPC', spec: '#' },
  { name: 'Legacy Billing API', owner: 'Finance FT', version: 'v0.9', status: 'Deprecated', type: 'REST', spec: '#' },
  { name: 'Search Service', owner: 'Discovery FT', version: 'v3.0', status: 'Experimental', type: 'GraphQL', spec: '#' },
]

const TYPE_COLORS = {
  REST: 'text-sky-400 bg-sky-500/10', GraphQL: 'text-pink-400 bg-pink-500/10',
  gRPC: 'text-violet-400 bg-violet-500/10', AsyncAPI: 'text-amber-400 bg-amber-500/10',
}

export default function ApiCatalogPage() {
  const [search, setSearch] = useState('')
  const filtered = APIS.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.owner.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="API Catalog"
          subtitle="Discover, manage and govern your API ecosystem"
          icon={BookOpen}
          accent={ACCENT}
          action={<button className="btn-primary text-xs">+ Register API</button>}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        <div className="card overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-800 flex items-center gap-3">
            <h3 className="text-sm font-semibold text-slate-200 flex-1">APIs</h3>
            <div className="w-60">
              <SearchBar value={search} onChange={setSearch} placeholder="Search APIs…" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-800">
                  {['API Name', 'Owner', 'Type', 'Version', 'Status', 'Spec'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-slate-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(api => (
                  <tr key={api.name} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3 text-slate-200 font-medium">{api.name}</td>
                    <td className="px-4 py-3 text-slate-400">{api.owner}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${TYPE_COLORS[api.type] || 'text-slate-400 bg-slate-500/10'}`}>{api.type}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-400">{api.version}</td>
                    <td className="px-4 py-3"><StatusBadge status={api.status} /></td>
                    <td className="px-4 py-3">
                      <a href={api.spec} className="text-brand-400 hover:underline">View</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-10 text-slate-600 text-xs">No APIs match your search</div>
            )}
          </div>
        </div>
      </div>

      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.apiCatalog}
          title="API Advisor"
          placeholder="Ask about API design, versioning, or finding the right API for your use case."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}