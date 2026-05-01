export default function Card({ children, className = '' }) {
  return (
    <div className={`glass-card rounded-[2rem] border border-white/70 p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)] ${className}`}>
      {children}
    </div>
  );
}
