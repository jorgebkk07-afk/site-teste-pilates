export default function Testimonial() {
  return (
    <section className="py-24 px-6 bg-secondary dot-pattern">
      <div className="max-w-3xl mx-auto fade-in-up">
        <div className="border-l-[3px] border-primary bg-card p-10 relative">
          <i className="fas fa-quote-left text-primary/10 text-6xl absolute top-6 right-8" />
          <blockquote className="font-serif text-xl sm:text-2xl italic text-accent leading-relaxed mb-8">
            "O Studio Fischer transformou minha relação com meu corpo. A atenção aos detalhes, 
            o cuidado de cada instrutor e o ambiente impecável fazem toda a diferença. 
            Não é apenas exercício, é uma experiência completa de bem-estar."
          </blockquote>
          <div className="gold-bar mb-3" />
          <p className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase">
            Ana Paula Monteiro · Aluna há 2 anos
          </p>
        </div>
      </div>
    </section>
  );
}
