const socials = ["LinkedIn", "Instagram", "Behance", "GitHub"];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-neo-cyan to-electric-blue font-display text-base font-semibold text-obsidian">
          VW
        </span>
        <p className="font-display text-lg text-white">Victor Wendehake</p>
        <p className="max-w-md text-sm text-mist">
          Consultoría independiente en ingeniería web, diseño de producto y
          contenido de marca — con base en Bogotá, trabajando con clientes en
          toda la región.
        </p>
        <div className="flex gap-6 text-sm text-mist">
          {socials.map((s) => (
            <a key={s} href="#" className="transition hover:text-neo-cyan">
              {s}
            </a>
          ))}
        </div>
        <p className="text-xs text-mist/60">
          © {new Date().getFullYear()} Victor Wendehake. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
