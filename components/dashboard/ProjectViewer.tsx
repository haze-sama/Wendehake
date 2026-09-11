"use client";

export default function ProjectViewer({
  imageUrl,
  watermarkLabel,
}: {
  imageUrl: string;
  watermarkLabel: string;
}) {
  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-glow-border select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt="Avance del proyecto"
        draggable={false}
        className="h-full w-full object-cover pointer-events-none"
      />

      {/* Marca de agua repetida para desalentar capturas/reuso */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="flex -rotate-[20deg] items-center justify-center text-xs font-semibold text-white"
          >
            {watermarkLabel}
          </span>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-xs text-white/80">
        Vista previa protegida · disponible para descarga tras la entrega final
      </div>
    </div>
  );
}
