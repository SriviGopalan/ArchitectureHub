import { useState } from 'react'
import { Building2, ChevronRight, Star } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import StatusBadge from '../../components/ui/StatusBadge'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import SearchBar from '../../components/ui/SearchBar'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#f97316'

const REF_ARCHS = [
  {
    id: 'RA-001', title: 'Event-Driven Microservices', domain: 'Integration', maturity: 'Approved',
    platform: 'AWS', summary: 'Loosely coupled microservices communicating via an event bus (Kafka/EventBridge). Supports CQRS and Event Sourcing.',
    components: ['API Gateway', 'Event Bus (Kafka)', 'Service Mesh (Istio)', 'CQRS Read Store', 'Outbox Pattern'],
    useCases: ['High-throughput order processing', 'Real-time analytics pipelines', 'Audit-critical domains'],
  },
  {
    id: 'RA-002', title: 'Serverless API Platform', domain: 'API', maturity: 'Approved',
    platform: 'AWS', summary: 'Fully serverless REST/GraphQL API using Lambda, API Gateway, DynamoDB, and Cognito for auth.',
    components: ['API Gateway', 'AWS Lambda', 'DynamoDB', 'Cognito', 'CloudFront'],
    useCases: ['Low-traffic internal APIs', 'Rapid prototyping', 'Cost-optimised workloads'],
  },
  {
    id: 'RA-003', title: 'Multi-Tier Web Application', domain: 'Web', maturity: 'Approved',
    platform: 'Azure', summary: 'Classic 3-tier: React SPA, Node.js API layer, PostgreSQL. Deployed on AKS with Azure CDN.',
    components: ['Azure CDN', 'App Service', 'AKS', 'Azure PostgreSQL', 'Azure AD B2C'],
    useCases: ['Customer-facing applications', 'B2B portals', 'Internal tools'],
  },
  {
    id: 'RA-004', title: 'Data Lakehouse', domain: 'Data', maturity: 'Beta',
    platform: 'GCP', summary: 'Unified batch and streaming data platform using BigQuery, Dataflow, and Cloud Storage with Delta Lake format.',
    components: ['Cloud Storage', 'Dataflow', 'BigQuery', 'Pub/Sub', 'Looker'],
    useCases: ['Enterprise analytics', 'ML feature store', 'Regulatory reporting'],
  },
  {
    id: 'RA-005', title: 'Zero-Trust Security Architecture', domain: 'Security', maturity: 'Approved',
    platform: 'Multi-cloud', summary: 'Identity-centric security model: no implicit trust, continuous verification via BeyondCorp principles.',
    components: ['Identity Provider (Okta)', 'mTLS', 'OPA (Policy Engine)', 'Vault (Secrets)', 'SIEM'],
    useCases: ['Regulated industries', 'Remote-first organisations', 'Multi-cloud deployments'],
  },
  {
    id: 'RA-006', title: 'ML Platform', domain: 'AI/ML', maturity: 'Beta',
    platform: 'AWS', summary: 'End-to-end ML platform: data ingestion, feature store, model training (SageMaker), serving, and monitoring.',
    components: ['Feature Store', 'SageMaker', 'MLflow', 'Model Registry', 'A/B Testing Gateway'],
    useCases: ['Recommendation engines', 'Fraud detection', 'Predictive analytics'],
  },
]

const DOMAINS = ['All', 'Integration', 'API', 'Web', 'Data', 'Security', 'AI/ML']
const MATURITY_COLORS = { Approved: '#10b981', Beta: '#0ea5e9', Experimental: '#8b5cf6' }

export default function RefArchPage() {
  const [search, setSearch] = useState('')
  const [domain, setDomain] = useState('All')
  const [expanded, setExpanded] = useState(null)

  const filtered = REF_ARCHS.filter(r =>
    (domain === 'All' || r.domain === domain) &&
    (r.title.toLowerCase().includes(search.toLowerCase()) || r.summary.toLowerCase().includes(search.toLowerCase()))
  )

  const metrics = [
    { label: 'Reference Architectures', value: REF_ARCHS.length, icon: Building2, accent: ACCENT },
    { label: 'Approved', value: REF_ARCHS.filter(r => r.maturity === 'Approved').length, icon: Building2, accent: '#10b981' },
    { label: 'Beta', value: REF_ARCHS.filter(r => r.maturity === 'Beta').length, icon: Building2, accent: '#0ea5e9' },
    { label: 'Domains', value: DOMAINS.length - 1, icon: Building2, accent: '#8b5cf6' },
  ]

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Reference Architectures"
          subtitle="Approved architectural blueprints for common platform patterns"
          icon={Building2}
          accent={ACCENT}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex gap-1 flex-wrap">
            {DOMAINS.map(d => (
              <button
                key={d}
                onClick={() => setDomain(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  domain === d ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="ml-auto w-56">
            <SearchBar value={search} onChange={setSearch} placeholder="Search architectures…" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {filtered.map(arch => {
            const maturityColor = MATURITY_COLORS[arch.maturity] || '#64748b'
            const isOpen = expanded === arch.id
            return (
              <div key={arch.id} className="card overflow-hidden">
                <button
                  className="w-full p-5 text-left hover:bg-slate-800/20 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : arch.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${ACCENT}15` }}>
                      <Building2 size={16} style={{ color: ACCENT }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono text-xs text-slate-500">{arch.id}</span>
                        <h3 className="text-sm font-semibold text-slate-200">{arch.title}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full border"
                          style={{ color: maturityColor, borderColor: `${maturityColor}40`, backgroundColor: `${maturityColor}12` }}>
                          {arch.maturity}
                        </span>
                        <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">{arch.platform}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{arch.summary}</p>
                    </div>
                    <ChevronRight size={14} className={`text-slate-600 flex-shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 border-t border-slate-800 pt-4 grid grid-cols-2 gap-4 animate-fade-in">
                    <div>
                      <p className="text-xs font-semibold text-slate-400 mb-2">Key Components</p>
                      <ul className="space-y-1">
                        {arch.components.map(c => (
                          <li key={c} className="flex items-center gap-2 text-xs text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: ACCENT }} />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 mb-2">Best For</p>
                      <ul className="space-y-1">
                        {arch.useCases.map(u => (
                          <li key={u} className="flex items-center gap-2 text-xs text-slate-400">
                            <Star size={10} className="flex-shrink-0 text-amber-500" />
                            {u}
                          </li>
                        ))}
                      </ul>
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
          systemPrompt={SYSTEM_PROMPTS.referenceArchitectures}
          title="Architecture Advisor"
          placeholder="Describe your requirements and I'll recommend the best reference architecture."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}