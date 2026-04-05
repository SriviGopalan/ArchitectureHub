import { Copy, Check, RotateCcw } from 'lucide-react'
import { useState } from 'react'

export default function DiagramCodeEditor({ code, onChange, diagramType }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="label mb-0">Diagram Code</label>
        <div className="flex gap-1.5">
          {code && (
            <>
              <button
                onClick={handleCopy}
                className="btn-ghost py-1 px-2 text-xs"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button onClick={() => onChange('')} className="btn-ghost py-1 px-2 text-xs">
                <RotateCcw size={12} />
                Clear
              </button>
            </>
          )}
        </div>
      </div>
      <textarea
        value={code}
        onChange={e => onChange(e.target.value)}
        placeholder={`Diagram code will appear here after generation...\n\nYou can also type or paste ${diagramType === 'drawio' ? 'Draw.io XML' : 'Mermaid'} code directly.`}
        rows={10}
        className="input resize-none font-mono text-xs leading-relaxed"
        spellCheck={false}
      />
    </div>
  )
}