import { useCountUp } from "@/hooks/useCountUp";

function Stat({ value, label, prefix = "" }: { value: number; label: string; prefix?: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center p-4">
      <div className="font-serif text-3xl font-bold text-primary">
        {prefix}{count}
      </div>
      <div className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase mt-1">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 dot-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left - 3 cols */}
          <div className="lg:col-span-3 fade-in-up">
            <div className="inline-block mb-6 px-5 py-1.5 border border-primary/30 text-[10px] font-sans font-semibold tracking-[4px] text-primary uppercase">
              Desde 2018
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-wide">
              Onde o método encontra <br />a <span className="text-primary">sofisticação</span>
            </h2>

            <div className="gold-bar mb-8" />

            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              O Studio Fischer nasceu da paixão por transformar vidas através do movimento consciente. 
              Com uma abordagem que une tradição e inovação, oferecemos uma experiência de Pilates 
              que transcende o exercício físico.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10 text-sm">
              Localizado no coração de Alphaville, nosso espaço de 800m² foi projetado para 
              proporcionar conforto, privacidade e resultados excepcionais em cada sessão.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 border border-border rounded-lg p-4 bg-card">
              <Stat value={850} label="Alunos" prefix="+" />
              <Stat value={14} label="Instrutores" />
              <Stat value={32} label="Aparelhos" />
              <Stat value={6} label="Salas" />
            </div>

            {/* Signature */}
            <div className="pt-6 border-t border-border">
              <div className="w-12 h-px bg-primary mb-3" />
              <p className="font-serif text-sm italic text-accent">Carla Fischer</p>
              <p className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase">Fundadora</p>
            </div>
          </div>

          {/* Right - 2 cols */}
          <div className="lg:col-span-2 fade-in-up">
            <div className="border border-primary/30 bg-card p-8 relative">
              <i className="fas fa-quote-left text-primary/20 text-4xl absolute top-4 left-4" />
              <blockquote className="font-serif text-lg italic text-accent leading-relaxed mt-8 mb-6">
                "Pilates não é apenas movimento. É a arte de despertar o corpo para uma vida mais plena."
              </blockquote>
              <div className="gold-bar mb-3" />
              <p className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase">
                Joseph Pilates
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
