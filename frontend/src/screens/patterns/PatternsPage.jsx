import { useState } from 'react'
import { Layers, ChevronRight } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import SearchBar from '../../components/ui/SearchBar'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#06b6d4'

const PATTERNS = [
  { name: 'Circuit Breaker', category: 'Resilience', tags: ['cloud', 'microservices'], summary: 'Prevents cascading failures by stopping calls to a failing service.', when: 'Use when calling unreliable external services or microservices.', tradeoffs: 'Adds latency in normal operation; requires fallback logic.' },
  { name: 'CQRS', category: 'Data', tags: ['event-driven', 'scalability'], summary: 'Separates read and write models to allow independent scaling.', when: 'Use when reads and writes have very different scaling requirements.', tradeoffs: 'Eventual consistency; increased complexity.' },
  { name: 'Event Sourcing', category: 'Data', tags: ['event-driven', 'audit'], summary: 'Persists state changes as a sequence of events.', when: 'Use when audit trail, temporal queries, or event replay are needed.', tradeoffs: 'Complexity of event schema evolution; eventual consistency.' },
  { name: 'Saga Pattern', category: 'Distributed', tags: ['microservices', 'transactions'], summary: 'Manages distributed transactions via a sequence of local transactions.', when: 'Use for long-running business transactions across microservices.', tradeoffs: 'Complex compensation logic; debugging difficulty.' },
  { name: 'Sidecar', category: 'Deployment', tags: ['kubernetes', 'service-mesh'], summary: 'Co-locates auxiliary functions (logging, proxy, config) next to the main container.', when: 'Use to add cross-cutting concerns without modifying the main service.', tradeoffs: 'Resource overhead; coupling to container orchestration.' },
  { name: 'API Gateway', category: 'Integration', tags: ['api', 'routing'], summary: 'Single entry point for clients that handles routing, auth, and rate limiting.', when: 'Use when multiple clients need access to multiple backend services.', tradeoffs: 'Single point of failure; potential bottleneck.' },
  { name: 'Strangler Fig', category: 'Migration', tags: ['legacy', 'refactoring'], summary: 'Incrementally replace a legacy system by routing traffic to new services.', when: 'Use when migrating a legacy monolith to microservices iteratively.', tradeoffs: 'Prolonged coexistence of old and new systems.' },
  { name: 'Bulkhead', category: 'Resilience', tags: ['isolation', 'cloud'], summary: 'Isolates components so failures do not cascade to other parts of the system.', when: 'Use when resource exhaustion in one area must not affect others.', tradeoffs: 'Resource provisioning overhead.' },
  { name: 'Outbox Pattern', category: 'Data', tags: ['event-driven', 'reliability'], summary: 'Ensures reliable event publishing by writing events to a DB outbox before publishing.', when: 'Use when you need guaranteed exactly-once event publishing with a database write.', tradeoffs: 'Additional DB table and polling/CDC infrastructure needed.' },
  { name: 'Backend For Frontend', category: 'API', tags: ['api', 'frontend'], summary: 'Separate backend API per client type (web, mobile, third-party).', when: 'Use when different clients have significantly different data requirements.', tradeoffs: 'Code duplication; multiple backends to maintain.' },
]

const CATEGORIES = ['All', 'Resilience', 'Data', 'Distributed', 'Deployment', 'Integration', 'Migration', 'API']

const CAT_COLORS = {
  Resilience: '#10b981', Data: '#8b5cf6', Distributed: '#f59e0b',
  Deployment: '#0ea5e9', Integration: ACCENT, Migration: '#f43f5e', API: '#06b6d4',
}

export default function PatternsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [expanded, setExpanded] = useState(null)

  const filtered = PATTERNS.filter(p =>
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.summary.toLowerCase().includes(search.toLowerCase()))
  )

  const metrics = [
    { label: 'Total Patterns', value: PATTERNS.length, icon: Layers, accent: ACCENT },
    { label: 'Categories', value: CATEGORIES.length - 1, icon: Layers, accent: '#8b5cf6' },
    { label: 'Resilience', value: PATTERNS.filter(p => p.category === 'Resilience').length, icon: Layers, accent: '#10b981' },
    { label: 'Data Patterns', value: PATTERNS.filter(p => p.category === 'Data').length, icon: Layers, accent: '#f59e0b' },
  ]

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Design Patterns"
          subtitle="Architecture and design pattern library with guidance"
          icon={Layers}
          accent={ACCENT}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex gap-1 flex-wrap">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  category === c ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="ml-auto w-56">
            <SearchBar value={search} onChange={setSearch} placeholder="Search patterns…" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filtered.map(pattern => {
            const color = CAT_COLORS[pattern.category] || ACCENT
            const isOpen = expanded === pattern.name
            return (
              <div key={pattern.name} className="card overflow-hidden">
                <button
                  className="w-full p-4 text-left flex items-start gap-3 hover:bg-slate-800/30 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : pattern.name)}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${color}15` }}>
                    <Layers size={14} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-200">{pattern.name}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: `${color}15`, color }}>{pattern.category}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{pattern.summary}</p>
                  </div>
                  <ChevronRight size={14} className={`text-slate-600 flex-shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-slate-800 pt-3 space-y-2 animate-fade-in">
                    <div>
                      <p className="text-xs font-semibold text-slate-400 mb-1">When to use</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{pattern.when}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 mb-1">Trade-offs</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{pattern.tradeoffs}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {pattern.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 text-xs rounded bg-slate-800 text-slate-500 border border-slate-700">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.patterns}
          title="Patterns Agent"
          placeholder="Describe your problem and I'll recommend the right pattern."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}