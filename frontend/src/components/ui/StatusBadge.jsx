const STATUS_STYLES = {
  active:      'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  accepted:    'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  proposed:    'bg-amber-500/15 text-amber-400 border-amber-500/30',
  draft:       'bg-amber-500/15 text-amber-400 border-amber-500/30',
  deprecated:  'bg-rose-500/15 text-rose-400 border-rose-500/30',
  superseded:  'bg-slate-500/15 text-slate-400 border-slate-500/30',
  stable:      'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  beta:        'bg-sky-500/15 text-sky-400 border-sky-500/30',
  experimental:'bg-violet-500/15 text-violet-400 border-violet-500/30',
  rejected:    'bg-rose-500/15 text-rose-400 border-rose-500/30',
  review:      'bg-orange-500/15 text-orange-400 border-orange-500/30',
  approved:    'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
}

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status?.toLowerCase()] || 'bg-slate-500/15 text-slate-400 border-slate-500/30'
  return (
    <span className={`badge border ${style}`}>
      {status}
    </span>
  )
}