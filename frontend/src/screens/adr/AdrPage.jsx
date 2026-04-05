import { useState } from 'react'
import { FileText, Plus, ChevronRight, X } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import StatusBadge from '../../components/ui/StatusBadge'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import SearchBar from '../../components/ui/SearchBar'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#f43f5e'

const ADRS = [
  { id: 'ADR-038', title: 'Adopt Event Sourcing for Order Domain', status: 'Accepted', date: '2026-03-25', author: 'Sarah K.', category: 'Data', context: 'The Orders domain requires full audit trail and temporal querying capabilities.', decision: 'We will implement Event Sourcing using an append-only event store (EventStoreDB) for the Order aggregate.', consequences: ['+ Full audit trail', '+ Temporal querying support', '- Increased operational complexity', '- Learning curve for developers'] },
  { id: 'ADR-037', title: 'Use OpenTelemetry for Distributed Tracing', status: 'Accepted', date: '2026-03-10', author: 'Dev T.', category: 'Observability', context: 'Teams are using disparate tracing libraries making cross-service debugging difficult.', decision: 'Standardise on OpenTelemetry SDK across all services. Jaeger as the tracing backend.', consequences: ['+ Vendor-neutral standard', '+ Cross-team consistency', '- Migration effort for existing services'] },
  { id: 'ADR-036', title: 'GraphQL Federation for API Gateway', status: 'Proposed', date: '2026-04-01', author: 'Priya M.', category: 'API', context: 'Multiple frontend teams are blocked waiting for BFF APIs to be built.', decision: 'Adopt Apollo Federation to allow each team to contribute their own subgraph.', consequences: ['+ Team autonomy', '+ Reduced backend bottleneck', '- Federation complexity', '- Apollo licensing cost'] },
  { id: 'ADR-035', title: 'Deprecate XML Config in Favour of YAML', status: 'Accepted', date: '2026-02-14', author: 'James L.', category: 'Standards', context: 'Inconsistent config formats across services.', decision: 'All new services must use YAML configuration. Existing XML configs to be migrated.', consequences: ['+ Consistency', '+ Tooling support', '- Migration cost'] },
  { id: 'ADR-034', title: 'Adopt Go for High-Throughput Services', status: 'Accepted', date: '2026-01-30', author: 'Anita R.', category: 'Technology', context: 'JVM services show memory overhead at scale for stateless processing.', decision: 'New high-throughput, stateless microservices should be written in Go.', consequences: ['+ Low memory footprint', '+ Fast startup', '- Language diversity increase'] },
  { id: 'ADR-033', title: 'Centralised Secret Management via Vault', status: 'Accepted', date: '2026-01-10', author: 'Mark B.', category: 'Security', context: 'Secrets stored in environment variables and config files create security risk.', decision: 'All secrets must be stored and retrieved via HashiCorp Vault.', consequences: ['+ Centralised audit', '+ Dynamic secrets', '- Vault operational overhead'] },
]

export default function AdrPage() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')

  const statuses = ['All', 'Accepted', 'Proposed', 'Deprecated', 'Superseded']
  const filtered = ADRS.filter(a =>
    (filter === 'All' || a.status === filter) &&
    (a.title.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()))
  )

  const metrics = [
    { label: 'Total ADRs', value: ADRS.length, icon: FileText, accent: ACCENT },
    { label: 'Accepted', value: ADRS.filter(a => a.status === 'Accepted').length, icon: FileText, accent: '#10b981' },
    { label: 'Proposed', value: ADRS.filter(a => a.status === 'Proposed').length, icon: FileText, accent: '#f59e0b' },
    { label: 'This Month', value: 3, icon: FileText, accent: '#0ea5e9' },
  ]

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Architecture Decision Records"
          subtitle="Log, track and link architectural decisions"
          icon={FileText}
          accent={ACCENT}
          action={<button className="btn-primary text-xs"><Plus size={12} />New ADR</button>}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex gap-1">
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === s ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="ml-auto w-56">
            <SearchBar value={search} onChange={setSearch} placeholder="Search ADRs…" />
          </div>
        </div>

        {/* ADR list */}
        <div className="space-y-2">
          {filtered.map(adr => (
            <button
              key={adr.id}
              onClick={() => setSelected(selected?.id === adr.id ? null : adr)}
              className="w-full card p-4 text-left hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand-400 flex-shrink-0">{adr.id}</span>
                <span className="text-sm text-slate-200 flex-1">{adr.title}</span>
                <StatusBadge status={adr.status} />
                <span className="text-xs text-slate-600 hidden sm:block">{adr.date}</span>
                <span className="text-xs text-slate-600 hidden md:block">{adr.author}</span>
                <ChevronRight size={14} className={`text-slate-600 transition-transform ${selected?.id === adr.id ? 'rotate-90' : ''}`} />
              </div>

              {selected?.id === adr.id && (
                <div className="mt-4 pt-4 border-t border-slate-800 text-left space-y-3 animate-fade-in" onClick={e => e.stopPropagation()}>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 mb-1">Context</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{adr.context}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 mb-1">Decision</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{adr.decision}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 mb-1">Consequences</p>
                    <ul className="space-y-0.5">
                      {adr.consequences.map((c, i) => (
                        <li key={i} className={`text-xs ${c.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.adr}
          title="ADR Agent"
          placeholder="Ask me to draft an ADR, explain a decision, or find related records."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}