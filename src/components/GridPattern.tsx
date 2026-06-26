interface GridPatternProps {
  color?: string;
}

export default function GridPattern({ color = 'cyan' }: GridPatternProps) {
  const colorMap = {
    cyan: 'rgba(6, 182, 212, 0.1)',
    pink: 'rgba(236, 72, 153, 0.1)',
    purple: 'rgba(168, 85, 247, 0.1)',
  };

  const glowColor = {
    cyan: 'rgba(6, 182, 212, 0.3)',
    pink: 'rgba(236, 72, 153, 0.3)',
    purple: 'rgba(168, 85, 247, 0.3)',
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${colorMap[color as keyof typeof colorMap]} 1px, transparent 1px),
            linear-gradient(90deg, ${colorMap[color as keyof typeof colorMap]} 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      ></div>
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${glowColor[color as keyof typeof glowColor]} 0%, transparent 70%)`,
        }}
      ></div>
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${glowColor[color as keyof typeof glowColor]} 0%, transparent 70%)`,
        }}
      ></div>
    </div>
  );
}
