import { useState } from 'react'
import { Cpu, CheckCircle2, FlaskConical, XCircle, BookMarked } from 'lucide-react'
import MetricCard from '../../components/ui/MetricCard'
import StatusBadge from '../../components/ui/StatusBadge'
import PageHeader from '../../components/layout/PageHeader'
import AgentPanel from '../../components/agent/AgentPanel'
import SearchBar from '../../components/ui/SearchBar'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#a78bfa'

const TECHNOLOGIES = [
  // Languages
  { name: 'Java 21', category: 'Language', status: 'Approved', version: '21 LTS', owner: 'Platform', useCase: 'Backend microservices, high-throughput processing', tags: ['backend', 'jvm'] },
  { name: 'Go', category: 'Language', status: 'Approved', version: '1.22', owner: 'Platform', useCase: 'High-throughput stateless services, CLI tooling', tags: ['backend', 'performance'] },
  { name: 'Python', category: 'Language', status: 'Approved', version: '3.12', owner: 'Data Platform', useCase: 'Data pipelines, ML models, scripting', tags: ['data', 'ml'] },
  { name: 'TypeScript', category: 'Language', status: 'Approved', version: '5.x', owner: 'Frontend FT', useCase: 'Frontend applications, Node.js services', tags: ['frontend', 'backend'] },

  // Frameworks
  { name: 'Spring Boot', category: 'Framework', status: 'Approved', version: '3.3', owner: 'Platform', useCase: 'Java REST services, event-driven apps', tags: ['java', 'backend'] },
  { name: 'React', category: 'Framework', status: 'Approved', version: '18', owner: 'Frontend FT', useCase: 'Web UIs, single-page applications', tags: ['frontend', 'ui'] },
  { name: 'FastAPI', category: 'Framework', status: 'Approved', version: '0.110', owner: 'Data Platform', useCase: 'Python REST/async APIs, ML model serving', tags: ['python', 'api'] },
  { name: 'Next.js', category: 'Framework', status: 'Experimental', version: '14', owner: 'Frontend FT', useCase: 'Server-side rendering, full-stack React apps', tags: ['frontend', 'ssr'] },

  // Databases
  { name: 'PostgreSQL', category: 'Database', status: 'Approved', version: '16', owner: 'Platform', useCase: 'Primary relational store for transactional services', tags: ['sql', 'relational'] },
  { name: 'MongoDB', category: 'Database', status: 'Approved', version: '7', owner: 'Platform', useCase: 'Document store for flexible-schema services', tags: ['nosql', 'document'] },
  { name: 'Redis', category: 'Database', status: 'Approved', version: '7.2', owner: 'Platform', useCase: 'Caching, session storage, pub/sub', tags: ['cache', 'nosql'] },
  { name: 'Elasticsearch', category: 'Database', status: 'Approved', version: '8.x', owner: 'Discovery FT', useCase: 'Full-text search, log aggregation', tags: ['search', 'analytics'] },
  { name: 'DynamoDB', category: 'Database', status: 'Experimental', version: 'AWS managed', owner: 'Platform', useCase: 'Serverless, high-scale key-value workloads', tags: ['aws', 'nosql'] },

  // Messaging
  { name: 'Apache Kafka', category: 'Messaging', status: 'Approved', version: '3.7', owner: 'Platform', useCase: 'Event streaming, async microservice communication', tags: ['events', 'streaming'] },
  { name: 'RabbitMQ', category: 'Messaging', status: 'Approved', version: '3.13', owner: 'Platform', useCase: 'Task queues, request-reply messaging', tags: ['queues', 'amqp'] },

  // Infrastructure
  { name: 'Kubernetes', category: 'Infrastructure', status: 'Approved', version: '1.30', owner: 'Platform', useCase: 'Container orchestration for all production workloads', tags: ['orchestration', 'containers'] },
  { name: 'Terraform', category: 'Infrastructure', status: 'Approved', version: '1.8', owner: 'Platform', useCase: 'Infrastructure-as-Code across AWS and Azure', tags: ['iac', 'cloud'] },
  { name: 'Istio', category: 'Infrastructure', status: 'Approved', version: '1.22', owner: 'Platform', useCase: 'Service mesh: mTLS, traffic management, observability', tags: ['service-mesh', 'security'] },

  // Observability
  { name: 'OpenTelemetry', category: 'Observability', status: 'Approved', version: '1.x', owner: 'Platform', useCase: 'Distributed tracing and metrics instrumentation standard', tags: ['tracing', 'metrics'] },
  { name: 'Prometheus + Grafana', category: 'Observability', status: 'Approved', version: 'Latest', owner: 'Platform', useCase: 'Metrics collection and dashboarding', tags: ['metrics', 'alerting'] },
  { name: 'Jaeger', category: 'Observability', status: 'Approved', version: '1.x', owner: 'Platform', useCase: 'Distributed tracing backend', tags: ['tracing'] },

  // Security
  { name: 'HashiCorp Vault', category: 'Security', status: 'Approved', version: '1.16', owner: 'Security FT', useCase: 'Secrets management, dynamic credentials, PKI', tags: ['secrets', 'pki'] },
  { name: 'OPA (Open Policy Agent)', category: 'Security', status: 'Approved', version: '0.65', owner: 'Security FT', useCase: 'Policy-as-code for authorisation decisions', tags: ['policy', 'authorisation'] },
  { name: 'Keycloak', category: 'Security', status: 'Deprecated', version: '24', owner: 'Identity FT', useCase: 'Being replaced by Okta for IdP', tags: ['idp', 'oauth'] },
]

const CATEGORIES = ['All', 'Language', 'Framework', 'Database', 'Messaging', 'Infrastructure', 'Observability', 'Security']

const STATUS_ICONS = {
  Approved: CheckCircle2,
  Experimental: FlaskConical,
  Deprecated: XCircle,
}

const STATUS_COLORS = {
  Approved: '#10b981',
  Experimental: '#8b5cf6',
  Deprecated: '#f43f5e',
}

const CAT_COLORS = {
  Language: '#0ea5e9', Framework: '#8b5cf6', Database: '#10b981',
  Messaging: '#f59e0b', Infrastructure: '#06b6d4', Observability: '#f97316',
  Security: '#f43f5e',
}

export default function FtCatalogPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = TECHNOLOGIES.filter(t =>
    (category === 'All' || t.category === category) &&
    (statusFilter === 'All' || t.status === statusFilter) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) ||
     t.useCase.toLowerCase().includes(search.toLowerCase()))
  )

  const metrics = [
    { label: 'Total Technologies', value: TECHNOLOGIES.length, icon: Cpu, accent: ACCENT },
    { label: 'Approved', value: TECHNOLOGIES.filter(t => t.status === 'Approved').length, icon: CheckCircle2, accent: '#c4b5fd' },
    { label: 'Experimental', value: TECHNOLOGIES.filter(t => t.status === 'Experimental').length, icon: FlaskConical, accent: '#e9d5ff' },
    { label: 'Deprecated', value: TECHNOLOGIES.filter(t => t.status === 'Deprecated').length, icon: XCircle, accent: '#7c3aed' },
  ]

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Foundational Technology Catalog"
          subtitle="Approved technologies, standards, and guidance for engineering teams"
          icon={Cpu}
          accent={ACCENT}
          action={<button className="btn-primary text-xs"><BookMarked size={12} />Add Technology</button>}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map(m => <MetricCard key={m.label} {...m} />)}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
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
          <div className="flex gap-1 ml-2 border-l border-slate-800 pl-3">
            {['All', 'Approved', 'Experimental', 'Deprecated'].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  statusFilter === s ? 'bg-slate-700 text-slate-200' : 'text-slate-600 hover:text-slate-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="ml-auto w-56">
            <SearchBar value={search} onChange={setSearch} placeholder="Search technologies…" />
          </div>
        </div>

        {/* Technology table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-800">
                  {['Technology', 'Category', 'Version', 'Status', 'Owner', 'Use Case'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-slate-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(tech => {
                  const catColor = CAT_COLORS[tech.category] || '#64748b'
                  const StatusIcon = STATUS_ICONS[tech.status] || CheckCircle2
                  const statusColor = STATUS_COLORS[tech.status] || '#64748b'
                  return (
                    <tr key={tech.name} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${catColor}15` }}>
                            <Cpu size={11} style={{ color: catColor }} />
                          </div>
                          <span className="font-medium text-slate-200">{tech.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="badge" style={{ backgroundColor: `${catColor}12`, color: catColor }}>{tech.category}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-400">{tech.version}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5" style={{ color: statusColor }}>
                          <StatusIcon size={11} />
                          <span>{tech.status}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-400">{tech.owner}</td>
                      <td className="px-4 py-3 text-slate-500 max-w-[240px]">{tech.useCase}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-10 text-slate-600 text-xs">No technologies match your filters</div>
            )}
          </div>
        </div>
      </div>

      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.ftCatalog}
          title="Technology Advisor"
          placeholder="Ask about approved technologies, alternatives, or adoption guidance."
          accent={ACCENT}
        />
      </div>
    </div>
  )
}