import { User, Bot, AlertCircle } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function AgentMessage({ message, accent = '#2563eb' }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-2.5 animate-fade-in ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={isUser
          ? { backgroundColor: '#334155' }
          : { backgroundColor: `${accent}20` }
        }
      >
        {isUser
          ? <User size={12} className="text-slate-400" />
          : <Bot size={12} style={{ color: accent }} />
        }
      </div>

      <div
        className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
          isUser
            ? 'text-slate-200'
            : message.error
              ? 'text-rose-300'
              : 'text-slate-300'
        }`}
        style={isUser
          ? { background: 'rgba(139,92,246,0.20)', border: '1px solid rgba(167,139,250,0.25)' }
          : message.error
            ? { background: 'rgba(190,18,60,0.15)', border: '1px solid rgba(244,63,94,0.30)' }
            : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(167,139,250,0.12)' }
        }
      >
        {message.error && <AlertCircle size={12} className="inline mr-1 text-rose-400" />}
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="agent-message-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content || '...'}</ReactMarkdown>
            {message.streaming && (
              <span className="inline-block w-1.5 h-3 bg-brand-500 animate-pulse ml-0.5 align-middle" />
            )}
          </div>
        )}
      </div>
    </div>
  )
}