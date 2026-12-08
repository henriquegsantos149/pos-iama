import { useEffect, useState } from 'react';

// Meia-noite de 01/01/2027 no horário de Brasília.
const enrollmentOfferEndsAt = new Date('2027-01-01T00:00:00-03:00').getTime();

const message = 'Olá! Tenho interesse na Pós IA.MA e quero começar em 2027. Podem me orientar sobre a turma e as condições de matrícula?';

const buttonClass = 'rounded-xl bg-yellow-400 px-4 py-3 font-bold text-black hover:bg-yellow-300';

export default function WaitingListStartOptions({ onClose }: { onClose: () => void }) {
  const [offerExpired, setOfferExpired] = useState(() => Date.now() >= enrollmentOfferEndsAt);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const checkExpiration = () => {
      const remaining = enrollmentOfferEndsAt - Date.now();
      setOfferExpired(remaining <= 0);
      if (remaining > 0) {
        timer = setTimeout(checkExpiration, Math.min(remaining, 86_400_000));
      }
    };
    checkExpiration();
    return () => clearTimeout(timer);
  }, []);

  if (offerExpired) {
    return (
      <>
        <p className="text-[var(--color-brand-light)]/70 font-secondary max-w-sm mx-auto leading-relaxed">
          Ficamos muito felizes pelo seu interesse em se especializar conosco! Nossa equipe entrará em contato com você em breve.
        </p>
        <button
          onClick={onClose}
          className="shape-leaf w-full bg-brand-gradient text-[var(--color-brand-dark)] font-bold py-4 rounded-xl uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer font-primary"
        >
          Fechar
        </button>
      </>
    );
  }

  return (
    <div className="grid gap-3">
      <p className="mb-2 text-white/80">Os valores passarão por um reajuste em janeiro de 2027. Faça sua matrícula até 31/12 e garanta as condições atuais!</p>
      <a className={buttonClass}
        href="https://pay.voompcreators.com.br/14929">
        Início imediato
      </a>
      <a className={buttonClass}
        href={`https://wa.me/5521982639824?text=${encodeURIComponent(message)}`}>
        Começar em 2027
      </a>
    </div>
  );
}
