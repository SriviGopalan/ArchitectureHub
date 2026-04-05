import { Download, ExternalLink } from 'lucide-react'

export default function DrawioPreview({ xml, className = '' }) {
  if (!xml?.trim()) {
    return (
      <div className={`flex items-center justify-center text-slate-600 text-xs ${className}`}>
        No Draw.io XML generated yet
      </div>
    )
  }

  const handleDownload = () => {
    const blob = new Blob([xml], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'diagram.drawio'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleOpenInDrawio = () => {
    const encoded = encodeURIComponent(xml)
    window.open(`https://app.diagrams.net/?src=architecture-hub#xml=${encoded}`, '_blank')
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex gap-2 flex-shrink-0">
        <button onClick={handleDownload} className="btn-secondary text-xs">
          <Download size={13} />
          Download .drawio
        </button>
        <button onClick={handleOpenInDrawio} className="btn-secondary text-xs">
          <ExternalLink size={13} />
          Open in Draw.io
        </button>
      </div>
      <div className="flex-1 font-mono text-xs text-slate-400 bg-slate-900 rounded-lg p-3 overflow-auto border border-slate-800 whitespace-pre-wrap">
        {xml}
      </div>
    </div>
  )
}