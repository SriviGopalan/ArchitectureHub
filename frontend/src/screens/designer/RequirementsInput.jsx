import { Wand2 } from 'lucide-react'
import LoadingSpinner from '../../components/ui/LoadingSpinner'

export default function RequirementsInput({ value, onChange, onGenerate, generating, diagramType }) {
  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') onGenerate()
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="label">Requirements / Description</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`Describe what you want to diagram...\n\nExample: "An e-commerce system where customers browse products, add to cart, checkout, and payments are processed via a third-party payment gateway. Orders are stored in a PostgreSQL database."`}
        rows={6}
        className="input resize-none font-mono text-xs leading-relaxed"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-600">⌘ + Enter to generate</span>
        <button
          onClick={onGenerate}
          disabled={!value.trim() || generating || !diagramType}
          className="btn-primary text-xs"
        >
          {generating ? <LoadingSpinner size="sm" /> : <Wand2 size={13} />}
          {generating ? 'Generating…' : 'Generate Diagram'}
        </button>
      </div>
      {!diagramType && (
        <p className="text-xs text-amber-500/80">Select a diagram type above first</p>
      )}
    </div>
  )
}