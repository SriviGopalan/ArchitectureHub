import { useEffect, useRef, useState, useCallback } from 'react'
import mermaid from 'mermaid'

let mermaidInitialized = false

function initMermaid() {
  if (mermaidInitialized) return
  mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    themeVariables: {
      background: '#0f172a',
      primaryColor: '#2563eb',
      primaryTextColor: '#e2e8f0',
      primaryBorderColor: '#334155',
      lineColor: '#64748b',
      secondaryColor: '#1e293b',
      tertiaryColor: '#1e293b',
      fontSize: '14px',
    },
    flowchart: { curve: 'basis', htmlLabels: true },
    sequence: { useMaxWidth: true },
  })
  mermaidInitialized = true
}

export function useMermaid() {
  const [svg, setSvg] = useState('')
  const [parseError, setParseError] = useState(null)
  const [rendering, setRendering] = useState(false)
  const containerRef = useRef(null)
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2)}`)

  const render = useCallback(async (code) => {
    if (!code?.trim()) {
      setSvg('')
      setParseError(null)
      return
    }

    initMermaid()
    setRendering(true)
    setParseError(null)

    try {
      const { svg: rendered } = await mermaid.render(idRef.current, code)
      setSvg(rendered)
    } catch (err) {
      setParseError(err.message || 'Invalid diagram syntax')
      setSvg('')
    } finally {
      setRendering(false)
    }
  }, [])

  return { svg, parseError, rendering, render, containerRef }
}