const items = [
  { icon: "fa-circle-check", text: "Centro de fisioterapia e reabilitação" },
  { icon: "fa-circle-check", text: "Espaço de nutrição esportiva" },
  { icon: "fa-circle-check", text: "Loja conceito de activewear" },
  { icon: "fa-circle-check", text: "Estúdio de mindfulness e meditação" },
];

export default function Investment() {
  return (
    <section id="investimento" className="py-24 px-6 dot-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="fade-in-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-wide mb-4">
              Um novo <span className="text-primary">capítulo</span>
            </h2>
            <div className="gold-bar mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
              Com um investimento de{" "}
              <span className="text-primary font-semibold">R$ 2,8 milhões</span>, o Studio Fischer 
              está ampliando suas instalações para oferecer uma experiência ainda mais completa 
              de saúde e bem-estar.
            </p>
            <div className="space-y-4">
              {items.map((it) => (
                <div key={it.text} className="flex items-center gap-3">
                  <i className={`fas ${it.icon} text-primary text-sm`} />
                  <span className="text-foreground text-sm">{it.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="fade-in-up">
            <div className="glow-box border border-primary/30 bg-card p-10 text-center">
              <div className="inline-block mb-6 px-5 py-1.5 border border-primary/30 text-[10px] font-sans font-semibold tracking-[4px] text-primary uppercase">
                Investimento
              </div>
              <div className="font-serif text-6xl md:text-7xl font-bold text-primary mb-4">
                R$ 2,8<span className="text-3xl ml-1">mi</span>
              </div>
              <div className="gold-bar mx-auto mb-6" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                Em ampliação e novos serviços para transformar o Studio Fischer no maior 
                centro de bem-estar premium de Alphaville.
              </p>
              <a
                href="#footer"
                className="inline-block px-8 py-3 bg-primary text-primary-foreground font-sans text-xs font-semibold tracking-[3px] hover:bg-accent transition-colors duration-300 uppercase"
              >
                SAIBA MAIS
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
