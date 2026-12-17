import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FileBarChart2,
  Layers,
  LayoutDashboard,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Badge } from '../common/Badge';
import { useWorkloads } from '../../hooks/useWorkloads';

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Overview',
    icon: LayoutDashboard,
    end: true,
    comingSoon: false,
  },
  {
    to: '/workloads',
    label: 'Workloads',
    icon: Layers,
    end: false,
    comingSoon: false,
    showCount: true,
  },
  {
    to: '/reports',
    label: 'Reports',
    icon: FileBarChart2,
    end: false,
    comingSoon: true,
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: Settings,
    end: false,
    comingSoon: true,
  },
];

function SidebarNav({ onNavigate }) {
  const { workloadCount, drafts } = useWorkloads();

  return (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200">
          <NavLink
            to="/"
            onClick={onNavigate}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <BrandLogo />
          </NavLink>
          {onNavigate && (
            <button
              type="button"
              onClick={onNavigate}
              aria-label="Close navigation menu"
              className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <nav aria-label="Main navigation" className="px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-800 border border-blue-100'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? 'text-blue-700'
                            : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {item.comingSoon && (
                      <Badge tone="neutral" className="text-[11px] px-1.5 py-0">
                        Soon
                      </Badge>
                    )}

                    {item.showCount && (workloadCount > 0 || drafts.length > 0) && (
                      <span
                        className={`ml-2 inline-flex items-center justify-center rounded-md px-1.5 py-0.5 text-[11px] font-medium tabular-nums ${
                          isActive
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {workloadCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-200 px-4 py-4">
        <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2.5">
          <p className="text-xs font-medium text-slate-800">Local workspace</p>
          <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed">
            Workloads are stored in your browser. Cost optimization &amp; reports arrive in upcoming releases.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ isMobileOpen, onCloseMobile }) {
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col border-r border-slate-200 bg-white">
        <SidebarNav />
      </aside>

      {/* Mobile slide-over drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl">
            <SidebarNav onNavigate={onCloseMobile} />
          </div>
        </div>
      )}
    </>
  );
}
