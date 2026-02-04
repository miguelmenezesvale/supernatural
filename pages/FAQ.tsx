
import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    { q: "Os vossos produtos são 100% orgânicos?", a: "Sim, todos os nossos ingredientes são de origem biológica certificada ou colhidos de forma sustentável no seu habitat natural." },
    { q: "Quanto tempo demora o envio?", a: "Para Portugal Continental, as encomendas demoram entre 24 a 48 horas úteis." },
    { q: "Posso devolver um produto?", a: "Aceitamos devoluções de produtos não abertos num prazo de 14 dias após a receção." },
    { q: "Como devo tomar os suplementos?", a: "Cada produto tem instruções específicas no rótulo. Recomendamos sempre a consulta de um profissional de saúde." }
  ];

  return (
    <main className="py-24 px-6 lg:px-20 max-w-[1000px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Apoio ao Cliente</span>
        <h1 className="serif-heading text-5xl md:text-6xl mb-6 italic">Perguntas Frequentes</h1>
        <p className="body-sans opacity-60 text-lg">Encontre respostas rápidas para as dúvidas mais comuns sobre rituais e encomendas.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden bg-white dark:bg-white/5">
            <summary className="flex justify-between items-center p-8 cursor-pointer list-none">
              <h3 className="font-bold text-lg md:text-xl pr-8">{faq.q}</h3>
              <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-45 text-primary">add</span>
            </summary>
            <div className="px-8 pb-8 text-lg opacity-70 leading-relaxed max-w-3xl">
              {faq.a}
            </div>
          </details>
        ))}
      </div>

      <div className="mt-20 p-12 bg-sage/30 dark:bg-primary/10 rounded-3xl text-center">
        <h3 className="serif-heading text-2xl mb-4">Ainda tem dúvidas?</h3>
        <p className="opacity-60 mb-8">Não hesite em contactar a nossa equipa de suporte direto.</p>
        <a href="/#/contacto" className="bg-white dark:bg-white/10 px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-xs border border-gray-100 dark:border-white/10 hover:bg-primary hover:text-white transition-all inline-block">Falar Connosco</a>
      </div>
    </main>
  );
};

export default FAQ;
