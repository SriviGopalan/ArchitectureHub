import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Hexagon } from 'lucide-react'
import { useState } from 'react'
import { NAV_ITEMS } from '../constants/navigation'

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className="flex flex-col sidebar-bg transition-all duration-300 relative flex-shrink-0"
      style={{ width: collapsed ? 60 : 240 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-white/[0.06] h-[60px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-600/30">
          <Hexagon size={15} className="text-white" fill="white" fillOpacity={0.2} />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-sm font-semibold text-white whitespace-nowrap">Architecture</div>
            <div className="text-xs text-brand-300 whitespace-nowrap font-medium tracking-wide">HUB</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-2 py-2.5 rounded-lg transition-all duration-150 group
               ${isActive
                 ? 'text-white'
                 : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
               }`
            }
            style={({ isActive }) => isActive
              ? { background: `linear-gradient(90deg, ${item.accent || '#2563eb'}25 0%, transparent 100%)`, borderLeft: `2px solid ${item.accent || '#2563eb'}` }
              : {}
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                  style={isActive ? { backgroundColor: `${item.accent || '#2563eb'}25` } : {}}
                >
                  <item.icon
                    size={15}
                    style={isActive ? { color: item.accent || '#60a5fa' } : {}}
                  />
                </div>
                {!collapsed && (
                  <span className="text-xs font-medium truncate">{item.label}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse button */}
      <div className="border-t border-white/[0.06] p-2">
        <button
          onClick={() => setCollapsed(c => !c)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.05] transition-colors text-xs"
        >
          {collapsed ? <ChevronRight size={14} /> : (
            <>
              <ChevronLeft size={14} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}