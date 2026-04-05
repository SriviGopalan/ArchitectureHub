import { DIAGRAM_TYPES } from '../../constants/diagramTypes'

export default function DiagramTypeSelector({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {DIAGRAM_TYPES.map(type => (
        <button
          key={type.id}
          onClick={() => onSelect(type.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            selected === type.id
              ? 'border-brand-500 bg-brand-500/15 text-brand-300'
              : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:text-slate-300'
          }`}
        >
          <span className={type.color}>{type.shortLabel}</span>
        </button>
      ))}
    </div>
  )
}