import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../constants/navigation'

export default function Topbar() {
  const { pathname } = useLocation()
  const current = NAV_ITEMS.find(item =>
    item.exact ? pathname === item.path : pathname.startsWith(item.path) && item.path !== '/'
  ) || NAV_ITEMS[0]

  return (
    <header className="h-[60px] flex-shrink-0 flex items-center justify-between px-6 topbar-bg">
      <div className="flex items-center gap-3">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${current.accent || '#2563eb'}18` }}
        >
          <current.icon size={14} style={{ color: current.accent || '#60a5fa' }} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">{current.label}</h2>
          <p className="text-xs text-slate-400 hidden sm:block">{current.description}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">All agents online</span>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
          A
        </div>
      </div>
    </header>
  )
}