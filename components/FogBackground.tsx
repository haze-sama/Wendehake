export default function FogBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian">
      <div className="absolute inset-0 bg-aurora-gradient" />
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="animate-fog absolute -left-1/4 top-[-10%] h-[60vh] w-[60vh] rounded-full bg-royal-violet/20 blur-[120px]" />
      <div className="animate-fog absolute right-[-15%] top-[30%] h-[50vh] w-[50vh] rounded-full bg-electric-blue/20 blur-[130px] [animation-delay:4s]" />
      <div className="animate-fog absolute bottom-[-15%] left-[20%] h-[55vh] w-[55vh] rounded-full bg-champagne-gold/10 blur-[140px] [animation-delay:8s]" />
    </div>
  );
}
