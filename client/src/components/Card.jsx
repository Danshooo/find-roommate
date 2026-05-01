export default function Card({ 
  children, 
  className = '', 
  variant = 'default',
  hover = false,
  glow = false 
}) {
  const variants = {
    default: 'glass-card',
    elevated: 'glass-card-elevated',
    subtle: 'glass-card-subtle',
    solid: 'bg-white'
  };

  return (
    <div 
      className={`
        ${variants[variant]} 
        rounded-[2rem] 
        border border-white/70 
        p-6 
        shadow-[0_18px_55px_rgba(15,23,42,0.08)]
        ${hover ? 'hover-lift cursor-pointer' : ''}
        ${glow ? 'card-glow' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
