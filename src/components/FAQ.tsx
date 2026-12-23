import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "Preciso saber programar para ingressar no curso?",
    a: "Não. A pós foi estruturada para quem está começando do zero. Você aprenderá os fundamentos de lógica e, principalmente, como usar assistentes e agentes de Inteligência Artificial modernos para acelerar e guiar a codificação das suas ferramentas."
  },
  {
    q: "O que é o entregável de conclusão de curso?",
    a: "Diga adeus ao TCC acadêmico comum. O nosso modelo foca em portfólio. Ao final da pós, o seu projeto de conclusão será um portfólio de sistemas funcionais (leitores de PDFs, mapas inteligentes, dashboards de telemetria) rodando em produção."
  },
  {
    q: "Como funcionam as aulas e a prática?",
    a: "O curso é 100% online (EAD). As aulas ficam gravadas e acessíveis na nossa plataforma 24 horas por dia, 7 dias por semana. Você pode assistir e praticar no seu próprio ritmo, conciliando com sua rotina de trabalho."
  },
  {
    q: "Quais tecnologias eu vou dominar?",
    a: "Você aprenderá a integrar bancos de dados não estruturados com modelos de linguagem (RAG), processamento de imagens orbitais via visão computacional, telemetria contínua com sensores IoT e a publicação de dashboards dinâmicos integrados com IAs."
  },
  {
    q: "O diploma é reconhecido pelo MEC?",
    a: "Sim, o certificado é válido em todo o país. Ele é emitido pelo Centro Universitário Anhanguera Pitágoras Unopar de Niterói, instituição credenciada pelo MEC e com nota 5 em educação a distância (CI-EaD, 2019). Como toda pós-graduação lato sensu, o curso não passa por reconhecimento individual: o que o MEC avalia é a instituição que certifica."
  },
  {
    q: "Como funciona o suporte para tirar dúvidas de código ou projetos?",
    a: "Você terá suporte direto e ativo através dos nossos canais de atendimento e da comunidade exclusiva de alunos."
  }
];

interface FAQProps {
  bgVariant?: 'light' | 'dark';
}

export default function FAQ({ bgVariant = 'light' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const bgClass = bgVariant === 'dark' ? 'bg-[var(--color-brand-dark)]' : 'bg-[var(--color-brand-dark-light)]';
  const textClass = bgVariant === 'dark' ? 'text-[var(--color-brand-light)]' : 'text-[var(--color-brand-dark)]';
  const textMutedClass = bgVariant === 'dark' ? 'text-[var(--color-brand-light)]/70' : 'text-[var(--color-brand-dark)]/70';

  return (
    <section id="faq" className={`py-16 md:py-24 ${bgClass} border-t border-black/5`}>


      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className={`text-3xl font-bold mb-4 font-primary uppercase tracking-wide ${textClass}`}>
            Perguntas <span className="text-brand-gradient">Frequentes</span>
          </h2>
          <p className={textMutedClass}>Tire suas dúvidas sobre a metodologia, certificação e acesso.</p>
        </div>


        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="shape-leaf bg-white border border-black/10 overflow-hidden transition-all duration-300 hover:border-[var(--color-brand-primary)]/50 shadow-md">
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className={`font-bold font-primary uppercase tracking-wide transition-colors ${isOpen ? 'text-[var(--color-brand-secondary)]' : 'text-[var(--color-brand-dark)]'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--color-brand-secondary)]' : 'text-[var(--color-brand-dark)]/40'}`} />
                </button>
                {/* Always rendered: crawlers and AI bots read the answer without a click */}
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                  <div className="px-8 pb-8 text-[var(--color-brand-dark)]/70 font-secondary leading-relaxed border-t border-black/5 pt-4">
                    {faq.a}
                  </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
