const modalities = [
  {
    icon: "fa-dumbbell",
    title: "Pilates Aparelhos",
    desc: "Sessões personalizadas em equipamentos de última geração importados da Alemanha. Reformer, Cadillac, Chair e Barrel para resultados precisos.",
  },
  {
    icon: "fa-leaf",
    title: "Pilates Solo",
    desc: "Aulas em pequenos grupos com foco em consciência corporal, flexibilidade e fortalecimento, utilizando acessórios premium.",
  },
  {
    icon: "fa-water",
    title: "GYROTONIC®",
    desc: "Método exclusivo disponível apenas no Studio Fischer em Alphaville. Movimentos tridimensionais que expandem a liberdade do corpo.",
  },
];

export default function Modalities() {
  return (
    <section id="modalidades" className="py-24 px-6 bg-secondary dot-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-block mb-6 px-5 py-1.5 border border-primary/30 text-[10px] font-sans font-semibold tracking-[4px] text-primary uppercase">
            Práticas
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-wide mb-4">
            Modalidades <span className="text-primary">exclusivas</span>
          </h2>
          <div className="gold-bar mx-auto" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modalities.map((m) => (
            <div
              key={m.title}
              className="fade-in-up group bg-card border border-border p-8 transition-all duration-400 hover:-translate-y-4 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="w-14 h-14 flex items-center justify-center border border-primary/30 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className={`fas ${m.icon} text-primary text-lg`} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{m.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{m.desc}</p>
              <a
                href="#footer"
                className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold tracking-[3px] text-primary uppercase group-hover:gap-3 transition-all duration-300"
              >
                CONHECER <i className="fas fa-arrow-right text-xs" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
