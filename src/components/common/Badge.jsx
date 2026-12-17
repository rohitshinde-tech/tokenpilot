const BADGE_STYLES = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  navy: 'bg-slate-900 text-white border-slate-900',
};

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border whitespace-nowrap ${
        BADGE_STYLES[tone] || BADGE_STYLES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
