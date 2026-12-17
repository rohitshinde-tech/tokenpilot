import { Menu } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Header({ title, subtitle, onOpenMobileMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 backdrop-blur px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <p className="text-base font-semibold text-slate-900 truncate">{title}</p>
          {subtitle && (
            <p className="hidden sm:block text-xs text-slate-500 truncate">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Small user-free product identity */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
          <span
            className="h-2 w-2 rounded-full bg-blue-600"
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-slate-700">
            TokenPilot · Workload Intake
          </span>
        </div>
        <div className="sm:hidden">
          <BrandLogo compact />
        </div>
      </div>
    </header>
  );
}
