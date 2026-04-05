import { useState, useCallback } from 'react'
import { PenTool, Download, RefreshCw } from 'lucide-react'
import AgentPanel from '../../components/agent/AgentPanel'
import MermaidRenderer from '../../components/diagram/MermaidRenderer'
import DrawioPreview from '../../components/diagram/DrawioPreview'
import DiagramTypeSelector from './DiagramTypeSelector'
import RequirementsInput from './RequirementsInput'
import FileImportZone from './FileImportZone'
import DiagramCodeEditor from './DiagramCodeEditor'
import { DIAGRAM_TYPES } from '../../constants/diagramTypes'
import { SYSTEM_PROMPTS } from '../../services/anthropic/systemPrompts'

const ACCENT = '#8b5cf6'

async function generateDiagramFromRequirements(requirements, diagramType, apiKey) {
  const type = DIAGRAM_TYPES.find(d => d.id === diagramType)
  if (!type) throw new Error('Unknown diagram type')

  const prompt = diagramType === 'drawio'
    ? `Generate a Draw.io XML diagram for the following requirements. Return ONLY valid mxGraph XML wrapped in \`\`\`xml ... \`\`\`:\n\n${requirements}`
    : `Generate a ${type.label} diagram using Mermaid.js ${type.mermaidType} syntax for the following requirements. Return ONLY the Mermaid code wrapped in \`\`\`mermaid ... \`\`\`:\n\n${requirements}`

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: SYSTEM_PROMPTS.designer(type.label),
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.error?.message || `HTTP ${response.status}`)
  }

  const data = await response.json()
  const text = data.content?.[0]?.text || ''

  const mermaidMatch = text.match(/```(?:mermaid)?\n([\s\S]*?)```/)
  const xmlMatch = text.match(/```(?:xml)?\n([\s\S]*?)```/)

  if (diagramType === 'drawio') return xmlMatch?.[1]?.trim() || text
  return mermaidMatch?.[1]?.trim() || text
}

export default function DesignerPage() {
  const [diagramType, setDiagramType] = useState('business')
  const [requirements, setRequirements] = useState('')
  const [diagramCode, setDiagramCode] = useState('')
  const [importedFile, setImportedFile] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [genError, setGenError] = useState(null)
  const [activeTab, setActiveTab] = useState('preview') // preview | code

  const currentType = DIAGRAM_TYPES.find(d => d.id === diagramType)
  const isDrawio = diagramType === 'drawio'

  const handleGenerate = async () => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      setGenError('VITE_ANTHROPIC_API_KEY is not set in .env')
      return
    }
    setGenerating(true)
    setGenError(null)
    try {
      const code = await generateDiagramFromRequirements(requirements, diagramType, apiKey)
      setDiagramCode(code)
      setActiveTab('preview')
    } catch (err) {
      setGenError(err.message)
    } finally {
      setGenerating(false)
    }
  }

  const handleImport = useCallback((file) => {
    setImportedFile(file)
    setDiagramCode(file.content)
    // Auto-detect type
    if (file.ext === '.drawio' || file.ext === '.xml') setDiagramType('drawio')
    else if (file.ext === '.mmd' || file.ext === '.md') setDiagramType('business')
    setActiveTab('preview')
  }, [])

  const handleAgentCode = useCallback((code, format) => {
    setDiagramCode(code)
    if (format === 'xml') setDiagramType('drawio')
    setActiveTab('preview')
  }, [])

  const handleDownloadSvg = () => {
    const svgEl = document.querySelector('.mermaid-container svg')
    if (!svgEl) return
    const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'diagram.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800/80 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${ACCENT}18` }}>
              <PenTool size={13} style={{ color: ACCENT }} />
            </div>
            <span className="text-sm font-semibold text-slate-200">Architecture Designer</span>
          </div>
          <div className="flex gap-2">
            {diagramCode && !isDrawio && (
              <button onClick={handleDownloadSvg} className="btn-secondary text-xs">
                <Download size={12} />
                Export SVG
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left panel: inputs */}
          <div className="w-[340px] flex-shrink-0 border-r border-slate-800 overflow-y-auto p-4 space-y-5">
            {/* Diagram type */}
            <div>
              <label className="label">Diagram Type</label>
              <DiagramTypeSelector selected={diagramType} onSelect={setDiagramType} />
              {currentType && (
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{currentType.description}</p>
              )}
            </div>

            {/* Requirements */}
            <RequirementsInput
              value={requirements}
              onChange={setRequirements}
              onGenerate={handleGenerate}
              generating={generating}
              diagramType={diagramType}
            />
            {genError && (
              <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-800/50 rounded-lg px-3 py-2">{genError}</p>
            )}

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-800" />
              <span className="text-xs text-slate-600">or import</span>
              <div className="flex-1 h-px bg-slate-800" />
            </div>

            {/* File import */}
            <div>
              <label className="label">Import Diagram File</label>
              <FileImportZone
                importedFile={importedFile}
                onImport={handleImport}
                onClear={() => { setImportedFile(null); setDiagramCode('') }}
              />
            </div>

            {/* Code editor */}
            <DiagramCodeEditor
              code={diagramCode}
              onChange={setDiagramCode}
              diagramType={diagramType}
            />
          </div>

          {/* Right panel: preview */}
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-950">
            {/* Preview tabs */}
            <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-800 flex-shrink-0">
              {['preview', 'example'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-slate-800 text-slate-200'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab === 'preview' ? 'Preview' : 'Example'}
                </button>
              ))}
              {diagramCode && !isDrawio && (
                <button
                  onClick={() => { setDiagramCode(diagramCode); }}
                  className="ml-auto btn-ghost py-1 px-2 text-xs"
                  title="Re-render"
                >
                  <RefreshCw size={11} />
                </button>
              )}
            </div>

            {/* Preview area */}
            <div className="flex-1 overflow-auto p-6">
              {activeTab === 'preview' ? (
                isDrawio ? (
                  <DrawioPreview xml={diagramCode} className="h-full" />
                ) : (
                  <MermaidRenderer
                    code={diagramCode}
                    className="min-h-[300px] flex items-center justify-center"
                  />
                )
              ) : (
                <div className="max-w-2xl">
                  <p className="text-xs text-slate-500 mb-3">
                    Example <span className="text-slate-300">{currentType?.label}</span> diagram:
                  </p>
                  {isDrawio ? (
                    <pre className="text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 rounded-lg p-4 overflow-auto whitespace-pre-wrap">
                      {currentType?.example}
                    </pre>
                  ) : (
                    <MermaidRenderer
                      code={currentType?.example}
                      className="min-h-[200px] flex items-center justify-center"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Agent panel */}
      <div className="w-[360px] flex-shrink-0">
        <AgentPanel
          systemPrompt={SYSTEM_PROMPTS.designer(currentType?.label)}
          title="Design Agent"
          placeholder="Ask me to generate or refine a diagram. I'll write the code for you."
          accent={ACCENT}
          onCodeExtracted={handleAgentCode}
        />
      </div>
    </div>
  )
}