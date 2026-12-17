import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const TONE_CONFIG = {
  error: {
    container: 'bg-red-50 border-red-200 text-red-900',
    iconClass: 'text-red-600',
    Icon: AlertCircle,
  },
  success: {
    container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    iconClass: 'text-emerald-600',
    Icon: CheckCircle2,
  },
  info: {
    container: 'bg-blue-50 border-blue-200 text-blue-900',
    iconClass: 'text-blue-700',
    Icon: Info,
  },
};

export function AlertBanner({ tone = 'info', title, message, onDismiss, className = '' }) {
  const config = TONE_CONFIG[tone] || TONE_CONFIG.info;
  const Icon = config.Icon;

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${config.container} ${className}`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${config.iconClass}`} aria-hidden="true" />
        <div className="min-w-0">
          {title && <p className="font-medium">{title}</p>}
          {message && <p className={title ? 'mt-0.5 opacity-90' : ''}>{message}</p>}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="shrink-0 p-1 rounded-md opacity-70 hover:opacity-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
