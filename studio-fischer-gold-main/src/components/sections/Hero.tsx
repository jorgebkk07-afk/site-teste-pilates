import heroBg from "@/assets/hero-bg.jpg";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center dot-pattern"
      style={{
        backgroundImage: `linear-gradient(to bottom, hsla(0,0%,4%,0.92), hsla(0,0%,4%,0.80)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-block mb-8 px-6 py-2 border border-primary/30 text-[10px] font-sans font-semibold tracking-[4px] text-primary uppercase">
          Excelência em Movimento
        </div>

        {/* Title */}
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-bold tracking-wider leading-tight mb-2">
          <span className="text-foreground">STUDIO</span>
          <br />
          <span className="text-primary">FISCHER</span>
        </h1>

        <div className="gold-bar mx-auto my-6" />

        <p className="font-sans text-xs tracking-[4px] text-muted-foreground uppercase mb-4">
          Pilates Premium · Alphaville
        </p>

        <p className="font-serif text-lg sm:text-xl text-accent italic mb-10 max-w-lg mx-auto">
          Mais que um estúdio. Um refúgio para corpo e mente.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#footer"
            className="px-8 py-3 bg-primary text-primary-foreground font-sans text-xs font-semibold tracking-[3px] hover:bg-accent transition-all duration-400 uppercase shadow-lg shadow-primary/20"
          >
            AGENDAR AVALIAÇÃO
          </a>
          <a
            href="#estrutura"
            className="px-8 py-3 border border-primary/50 text-primary font-sans text-xs font-semibold tracking-[3px] hover:bg-primary/10 transition-all duration-400 uppercase"
          >
            CONHECER ESPAÇO
          </a>
        </div>

        {/* Seals */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { icon: "fa-cogs", text: "Equipamentos Alemães" },
            { icon: "fa-award", text: "Instrutores Certificados" },
            { icon: "fa-gem", text: "Ambiente Exclusivo" },
          ].map((s) => (
            <div key={s.text} className="flex items-center justify-center gap-3">
              <i className={`fas ${s.icon} text-primary text-sm`} />
              <span className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase">
                {s.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
