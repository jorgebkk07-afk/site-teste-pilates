import { useState, FormEvent } from "react";

const socials = [
  { icon: "fa-instagram", href: "#" },
  { icon: "fa-facebook-f", href: "#" },
  { icon: "fa-youtube", href: "#" },
  { icon: "fa-whatsapp", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer id="footer" className="pt-20 pb-8 px-6 bg-secondary border-t border-border dot-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-primary mb-3 tracking-wider">
              Studio Fischer
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              O destino premium para quem busca excelência em Pilates em Alphaville.
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  className="w-9 h-9 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <i className={`fab ${s.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-serif text-lg font-bold text-foreground mb-4">Horários</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Segunda a Sexta: 6h às 21h</p>
              <p>Sábado: 8h às 14h</p>
              <p>Domingo: Fechado</p>
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-serif text-lg font-bold text-foreground mb-4">Contato</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><i className="fas fa-phone text-primary text-xs mr-2" />(11) 4195-8800</p>
              <p><i className="fas fa-envelope text-primary text-xs mr-2" />contato@studiofischer.com.br</p>
              <p><i className="fas fa-location-dot text-primary text-xs mr-2" />Av. Andrômeda, 600 – Alphaville, Barueri/SP</p>
            </div>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-serif text-lg font-bold text-foreground mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Receba novidades e conteúdos exclusivos.
            </p>
            <form onSubmit={handleSubmit} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu e-mail"
                className="flex-1 min-w-0 px-4 py-2.5 bg-card border border-primary/30 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary text-primary-foreground font-sans text-xs font-semibold tracking-[2px] hover:bg-accent transition-colors uppercase"
              >
                OK
              </button>
            </form>
            {sent && (
              <p className="mt-3 text-xs text-primary font-sans tracking-wide">
                <i className="fas fa-check-circle mr-1" />
                E-mail cadastrado com sucesso!
              </p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary/20 pt-6 text-center">
          <p className="text-[10px] font-sans tracking-[2px] text-muted-foreground uppercase">
            © 2026 Studio Fischer Pilates. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
