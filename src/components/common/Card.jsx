export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl shadow-xs ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
