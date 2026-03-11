export function LandingHero() {
  const ticker = "REPUTACIÓN — TERRITORIOS — NARRATIVAS — ESTRATEGIA — ";

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-black text-white overflow-hidden">
      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-6 md:px-16">
        <span className="text-xl font-bold tracking-tight">BRANDPULSE</span>
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">
          Para CMOs
        </span>
      </nav>

      {/* Main content */}
      <div className="px-8 md:px-16 pt-32 pb-20">
        <div className="animate-fade-up">
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-white/50">
            Herramienta gratuita de diagnóstico
          </p>
        </div>

        <h1 className="animate-fade-up-delay-1 text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.9] tracking-tighter">
          DESCUBRE
          <br />
          EL PULSO
          <br />
          <span className="text-white/20">DE TU MARCA</span>
        </h1>

        <div className="animate-fade-up-delay-2 mt-12 max-w-lg">
          <p className="text-lg leading-relaxed text-white/60 md:text-xl">
            Analiza la reputación, territorios y narrativas de tu marca.
            Diagnóstico accionable en segundos.
          </p>
        </div>

        <div className="animate-fade-up-delay-3 mt-10">
          <a
            href="#analyze"
            className="group inline-flex items-center gap-3 border border-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all hover:bg-white hover:text-black"
          >
            Analizar marca
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Ticker */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 py-4 overflow-hidden">
        <div className="animate-ticker flex whitespace-nowrap">
          <span className="text-xs uppercase tracking-[0.4em] text-white/20 pr-4">
            {ticker.repeat(8)}
          </span>
        </div>
      </div>
    </section>
  );
}
