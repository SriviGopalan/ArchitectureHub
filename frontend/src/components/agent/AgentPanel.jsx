import { useRef, useEffect, useState } from 'react'
import { Bot, Send, Trash2, Sparkles } from 'lucide-react'
import { useAgent } from '../../hooks/useAgent'
import AgentMessage from './AgentMessage'
import LoadingSpinner from '../ui/LoadingSpinner'

export default function AgentPanel({ systemPrompt, title = 'AI Agent', placeholder, accent = '#2563eb', onCodeExtracted }) {
  const { messages, loading, sendMessage, clearMessages } = useAgent(systemPrompt)
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Extract code blocks from assistant messages and notify parent
  useEffect(() => {
    if (!onCodeExtracted || messages.length === 0) return
    const last = messages[messages.length - 1]
    if (last?.role === 'assistant' && !last.streaming) {
      const mermaidMatch = last.content.match(/```(?:mermaid)\n([\s\S]*?)```/)
      const xmlMatch = last.content.match(/```(?:xml)\n([\s\S]*?)```/)
      if (mermaidMatch) onCodeExtracted(mermaidMatch[1].trim(), 'mermaid')
      else if (xmlMatch) onCodeExtracted(xmlMatch[1].trim(), 'xml')
    }
  }, [messages, onCodeExtracted])

  const handleSend = () => {
    if (!input.trim() || loading) return
    sendMessage(input.trim())
    setInput('')
    textareaRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full border-l border-violet-500/20" style={{ background: 'rgba(22, 6, 50, 0.88)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-violet-500/20 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${accent}20` }}
          >
            <Sparkles size={14} style={{ color: accent }} />
          </div>
          <span className="text-sm font-medium text-slate-200">{title}</span>
          <span className="text-xs text-slate-600">Claude</span>
        </div>
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="btn-ghost p-1.5 text-slate-600 hover:text-slate-300"
            title="Clear conversation"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: `${accent}15` }}
            >
              <Bot size={22} style={{ color: accent }} />
            </div>
            <p className="text-sm font-medium text-slate-300 mb-1">How can I help?</p>
            <p className="text-xs text-slate-500 max-w-[220px]">
              {placeholder || 'Ask me anything about architecture, diagrams, or best practices.'}
            </p>
          </div>
        )}
        {messages.map(msg => (
          <AgentMessage key={msg.id} message={msg} accent={accent} />
        ))}
        {loading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex gap-2 items-center text-slate-500 text-xs">
            <LoadingSpinner size="sm" />
            <span>Thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-violet-500/20 flex-shrink-0">
        <div className="flex gap-2 items-end">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question... (Enter to send)"
            rows={2}
            className="input flex-1 resize-none text-xs leading-relaxed py-2"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-2 rounded-lg transition-colors flex-shrink-0 disabled:opacity-40"
            style={{ backgroundColor: accent }}
          >
            {loading ? <LoadingSpinner size="sm" /> : <Send size={14} className="text-white" />}
          </button>
        </div>
        <p className="text-xs text-slate-600 mt-1.5">Shift+Enter for new line</p>
      </div>
    </div>
  )
}