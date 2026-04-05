import { useNavigate } from 'react-router-dom'
import { ArrowRight, Hexagon, Zap, CheckCircle2 } from 'lucide-react'
import {
  DesignAgentAvatar,
  GovernanceAgentAvatar,
  ApiAgentAvatar,
  TechAgentAvatar,
  AdrAgentAvatar,
  PatternsAgentAvatar,
  RefArchAgentAvatar,
} from '../../components/agent/AgentAvatar'

const AGENTS = [
  {
    id: 'design',
    name: 'Design Agent',
    role: 'Architecture Designer',
    path: '/designer',
    accent: '#a855f7',
    accentLight: '#c084fc',
    Avatar: DesignAgentAvatar,
    description: 'Generates Biz, C4, Sequence and Draw.io diagrams from plain-text requirements. Import existing diagram files and refine them conversationally.',
    capabilities: ['Business process diagrams', 'C4 Model (Context → Code)', 'Sequence diagrams', 'Draw.io XML export', 'Import .mmd .puml .drawio'],
    status: 'Active',
  },
  {
    id: 'governance',
    name: 'Governance Agent',
    role: 'Architecture Governance',
    path: '/governance',
    accent: '#10b981',
    accentLight: '#34d399',
    Avatar: GovernanceAgentAvatar,
    description: 'Advises on architecture review processes, compliance gaps, risk assessment, and governance frameworks including TOGAF and SAFe.',
    capabilities: ['ARB review guidance', 'Policy compliance checks', 'Risk classification', 'TOGAF alignment', 'RFC drafting'],
    status: 'Active',
  },
  {
    id: 'api',
    name: 'API Advisor',
    role: 'API Catalog Specialist',
    path: '/api-catalog',
    accent: '#0ea5e9',
    accentLight: '#38bdf8',
    Avatar: ApiAgentAvatar,
    description: 'Helps design REST, GraphQL, gRPC and AsyncAPI interfaces. Advises on versioning, lifecycle management, security and discoverability.',
    capabilities: ['REST & GraphQL design', 'OpenAPI spec guidance', 'Versioning strategies', 'API security patterns', 'Contract testing'],
    status: 'Active',
  },
  {
    id: 'tech',
    name: 'Technology Advisor',
    role: 'Foundational Tech Catalog',
    path: '/ft-catalog',
    accent: '#a78bfa',
    accentLight: '#c4b5fd',
    Avatar: TechAgentAvatar,
    description: 'Guides selection of approved technologies from the catalog. Explains trade-offs, adoption paths, and deprecation guidance.',
    capabilities: ['Tech selection guidance', 'Trade-off analysis', 'Adoption roadmaps', 'Deprecation planning', 'Technology radar'],
    status: 'Active',
  },
  {
    id: 'adr',
    name: 'ADR Agent',
    role: 'Decision Records',
    path: '/adr',
    accent: '#f43f5e',
    accentLight: '#fb7185',
    Avatar: AdrAgentAvatar,
    description: 'Drafts Architecture Decision Records in MADR format. Links related decisions, identifies consequences, and tracks decision lifecycle.',
    capabilities: ['MADR format drafting', 'Context & consequence mapping', 'ADR lifecycle tracking', 'Related ADR linking', 'Decision review prompts'],
    status: 'Active',
  },
  {
    id: 'patterns',
    name: 'Patterns Agent',
    role: 'Design Patterns Library',
    path: '/patterns',
    accent: '#06b6d4',
    accentLight: '#22d3ee',
    Avatar: PatternsAgentAvatar,
    description: 'Recommends design and architecture patterns for your problem context. Explains trade-offs, anti-patterns, and implementation guidance.',
    capabilities: ['Pattern recommendation', 'GoF & cloud patterns', 'Integration patterns (EIP)', 'Anti-pattern detection', 'Trade-off analysis'],
    status: 'Active',
  },
  {
    id: 'refarch',
    name: 'Architecture Advisor',
    role: 'Reference Architectures',
    path: '/reference-architectures',
    accent: '#f97316',
    accentLight: '#fb923c',
    Avatar: RefArchAgentAvatar,
    description: 'Recommends approved reference architectures for your domain. Customises blueprints to organisational constraints and cloud platform.',
    capabilities: ['Ref arch selection', 'Cloud platform alignment', 'Non-functional mapping', 'Maturity assessment', 'DDD alignment'],
    status: 'Active',
  },
]

const REGISTRY_COLS = ['Agent', 'Role', 'Module', 'Capabilities', 'Status']

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* ── Hero ── */}
        <div className="relative mb-12 overflow-hidden rounded-2xl border border-white/[0.08] p-8"
          style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.12) 50%, rgba(6,182,212,0.08) 100%)' }}>
          {/* Background glow blobs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }} />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl"
            style={{ background: 'radial-gradient(circle, #0ea5e9, transparent)' }} />

          <div className="relative flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-600/40"
              style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              <Hexagon size={22} className="text-white" fill="white" fillOpacity={0.2} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Architecture Hub</h1>
              <p className="text-sm text-slate-400 mt-0.5">AI-Powered Enterprise Architecture Platform</p>
            </div>
          </div>
          <p className="relative text-slate-300 text-sm leading-relaxed max-w-2xl mb-6">
            Seven specialised AI agents — each an expert in their domain — help you design diagrams, govern standards,
            manage APIs, track decisions, select patterns, and browse reference architectures.
          </p>
          <div className="relative flex flex-wrap gap-4 text-xs text-slate-400">
            {[
              { n: '7', label: 'AI Agents' },
              { n: '142', label: 'APIs Catalogued' },
              { n: '38', label: 'ADRs Recorded' },
              { n: '64', label: 'Patterns' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="text-lg font-bold text-white">{s.n}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Agent Catalog ── */}
        <div className="mb-3 flex items-center gap-2">
          <Zap size={14} className="text-brand-400" />
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Agent Catalog</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {AGENTS.map(agent => (
            <button
              key={agent.id}
              onClick={() => navigate(agent.path)}
              className="group text-left rounded-2xl border transition-all duration-200 overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                borderColor: 'rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${agent.accent}50`
                e.currentTarget.style.background = `rgba(255,255,255,0.05)`
                e.currentTarget.style.boxShadow = `0 8px 32px ${agent.accent}18`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Avatar area */}
              <div className="relative p-5 pb-3 flex items-center gap-4">
                <div className="relative w-16 h-16 flex-shrink-0">
                  {/* Glow ring */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"
                    style={{ background: `radial-gradient(circle, ${agent.accent}40, transparent 70%)` }} />
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${agent.accent}18, ${agent.accent}08)`, border: `1px solid ${agent.accent}30` }}>
                    <agent.Avatar />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-xs text-emerald-400 font-medium">{agent.status}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">{agent.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{agent.role}</p>
                </div>
              </div>

              {/* Description */}
              <div className="px-5 pb-3">
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{agent.description}</p>
              </div>

              {/* Capabilities */}
              <div className="px-5 pb-4">
                <div className="flex flex-wrap gap-1">
                  {agent.capabilities.slice(0, 3).map(c => (
                    <span key={c}
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: `${agent.accent}15`, color: agent.accentLight }}
                    >
                      {c}
                    </span>
                  ))}
                  {agent.capabilities.length > 3 && (
                    <span className="text-xs px-2 py-0.5 rounded-full text-slate-500"
                      style={{ background: 'rgba(255,255,255,0.05)' }}>
                      +{agent.capabilities.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="px-5 py-3 flex items-center justify-between border-t border-white/[0.05]">
                <span className="text-xs font-medium" style={{ color: agent.accent }}>Open module</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" style={{ color: agent.accent }} />
              </div>
            </button>
          ))}
        </div>

        {/* ── Agent Registry ── */}
        <div className="mb-3 flex items-center gap-2">
          <CheckCircle2 size={14} className="text-brand-400" />
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Agent Registry</h2>
        </div>

        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {REGISTRY_COLS.map(h => (
                    <th key={h} className="text-left px-5 py-3 text-slate-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AGENTS.map(agent => (
                  <tr
                    key={agent.id}
                    className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors cursor-pointer"
                    onClick={() => navigate(agent.path)}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0"
                          style={{ background: `linear-gradient(135deg, ${agent.accent}20, ${agent.accent}08)`, border: `1px solid ${agent.accent}25` }}>
                          <agent.Avatar />
                        </div>
                        <span className="font-medium text-white">{agent.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-400">{agent.role}</td>
                    <td className="px-5 py-3">
                      <button
                        onClick={e => { e.stopPropagation(); navigate(agent.path) }}
                        className="text-xs px-2 py-1 rounded-lg font-medium transition-colors"
                        style={{ background: `${agent.accent}15`, color: agent.accentLight }}
                      >
                        {agent.path.replace('/', '').replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Home'}
                      </button>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {agent.capabilities.map(c => (
                          <span key={c} className="text-slate-500">{c}</span>
                        )).reduce((acc, el, i) => i === 0 ? [el] : [...acc, <span key={`sep-${i}`} className="text-slate-700"> · </span>, el], [])}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-emerald-400 font-medium">{agent.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="h-8" />
      </div>
    </div>
  )
}