import { Compass } from 'lucide-react';

export function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
        <Compass className="h-4 w-4 text-blue-400" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold tracking-tight text-slate-900 truncate">
            TokenPilot
          </span>
        </div>
        {!compact && (
          <p className="text-[11px] leading-tight text-slate-500 truncate">
            LLM Cost Optimizer
          </p>
        )}
      </div>
    </div>
  );
}
