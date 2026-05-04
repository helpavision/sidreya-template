export function Wave({ fill, className = "", style = {} }: { fill: string, className?: string, style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className={`w-full h-auto ${className}`} style={style}>
      <path 
        fill={fill} 
        d="M0,192L48,181.3C96,171,192,149,288,149.3C384,149,480,171,576,192C672,213,768,235,864,229.3C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
      ></path>
    </svg>
  );
}
