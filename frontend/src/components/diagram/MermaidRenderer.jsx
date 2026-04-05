import { useEffect, useRef } from 'react'
import { useMermaid } from '../../hooks/useMermaid'
import LoadingSpinner from '../ui/LoadingSpinner'
import { AlertCircle, ImageOff } from 'lucide-react'

export default function MermaidRenderer({ code, className = '' }) {
  const { svg, parseError, rendering, render } = useMermaid()
  const prevCode = useRef(null)

  useEffect(() => {
    if (code !== prevCode.current) {
      prevCode.current = code
      render(code)
    }
  }, [code, render])

  if (!code?.trim()) {
    return (
      <div className={`flex items-center justify-center text-slate-600 ${className}`}>
        <div className="text-center">
          <ImageOff size={32} className="mx-auto mb-2 opacity-40" />
          <p className="text-xs">No diagram code yet</p>
        </div>
      </div>
    )
  }

  if (rendering) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (parseError) {
    return (
      <div className={`flex items-center justify-center p-4 ${className}`}>
        <div className="text-center max-w-sm">
          <AlertCircle size={28} className="mx-auto mb-2 text-rose-500" />
          <p className="text-xs font-medium text-rose-400 mb-1">Diagram Syntax Error</p>
          <p className="text-xs text-slate-500 font-mono">{parseError}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`mermaid-container overflow-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}