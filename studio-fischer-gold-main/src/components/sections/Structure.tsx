const features = [
  { icon: "fa-wind", title: "Climatização", desc: "Ar condicionado central e purificadores de ar" },
  { icon: "fa-shower", title: "Vestiários", desc: "Armários inteligentes e amenities GRANADO" },
  { icon: "fa-square-parking", title: "Estacionamento", desc: "100 vagas com manobrista" },
  { icon: "fa-mug-hot", title: "Lounge", desc: "Café espresso e água aromatizada" },
];

export default function Structure() {
  return (
    <section id="estrutura" className="py-24 px-6 dot-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-block mb-6 px-5 py-1.5 border border-primary/30 text-[10px] font-sans font-semibold tracking-[4px] text-primary uppercase">
            Espaço
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-wide mb-4">
            Estrutura pensada <span className="text-primary">para você</span>
          </h2>
          <div className="gold-bar mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="fade-in-up group text-center p-8 bg-card border border-border transition-all duration-400 hover:scale-105 hover:border-primary/50"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center border border-primary/30 rounded-full mb-5 group-hover:border-primary transition-colors duration-300">
                <i className={`fas ${f.icon} text-primary text-xl`} />
              </div>
              <h4 className="font-serif text-xl font-bold text-foreground mb-2">{f.title}</h4>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
