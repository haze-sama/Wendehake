const STATUS_MAP: Record<string, { label: string; className: string }> = {
  lead: { label: "Briefing pendiente", className: "bg-white/10 text-mist" },
  briefing_enviado: { label: "Briefing enviado", className: "bg-electric-blue/20 text-electric-blue" },
  cliente_pagado: { label: "Proyecto confirmado", className: "bg-champagne-gold/20 text-champagne-gold" },
  en_progreso: { label: "En progreso", className: "bg-neo-cyan/20 text-neo-cyan" },
  entregado: { label: "Entregado", className: "bg-green-500/20 text-green-400" },
};

export default function StatusBadge({ status }: { status: string }) {
  const info = STATUS_MAP[status] ?? { label: status, className: "bg-white/10 text-mist" };
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-sm font-semibold ${info.className}`}>
      {info.label}
    </span>
  );
}
