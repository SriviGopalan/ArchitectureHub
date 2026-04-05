import { useState, useCallback, useRef } from 'react'

export function useAgent(systemPrompt) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const sendMessage = useCallback(async (userContent) => {
    setError(null)
    const userMsg = { role: 'user', content: userContent, id: Date.now() }
    const assistantId = Date.now() + 1

    setMessages(prev => [...prev, userMsg, { role: 'assistant', content: '', id: assistantId, streaming: true }])
    setLoading(true)

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      const errMsg = 'VITE_ANTHROPIC_API_KEY is not set. Add it to your .env file.'
      setMessages(prev => prev.map(m => m.id === assistantId
        ? { ...m, content: errMsg, streaming: false, error: true }
        : m
      ))
      setLoading(false)
      return
    }

    // Build message history for the API call (exclude current streaming placeholder)
    const history = [...messages, userMsg].map(({ role, content }) => ({ role, content }))

    try {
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
          system: systemPrompt,
          messages: history,
          stream: true,
        }),
        signal: abortRef.current?.signal,
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error?.message || `HTTP ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                accumulated += parsed.delta.text
                setMessages(prev => prev.map(m => m.id === assistantId
                  ? { ...m, content: accumulated }
                  : m
                ))
              }
            } catch {
              // skip malformed SSE lines
            }
          }
        }
      }

      setMessages(prev => prev.map(m => m.id === assistantId
        ? { ...m, streaming: false }
        : m
      ))
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(err.message)
      setMessages(prev => prev.map(m => m.id === assistantId
        ? { ...m, content: `Error: ${err.message}`, streaming: false, error: true }
        : m
      ))
    } finally {
      setLoading(false)
    }
  }, [messages, systemPrompt])

  const clearMessages = useCallback(() => setMessages([]), [])

  return { messages, loading, error, sendMessage, clearMessages }
}