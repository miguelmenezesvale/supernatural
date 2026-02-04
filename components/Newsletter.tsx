
import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-24 px-6 border-t border-gray-100 dark:border-white/5 bg-background-light dark:bg-background-dark">
      <div className="max-w-[800px] mx-auto text-center">
        <h2 className="serif-heading text-4xl mb-6 italic text-primary">Junte-se ao Círculo</h2>
        <p className="body-sans opacity-70 mb-10 text-lg">Receba mensalmente o nosso "Botanical Digest", com dicas de rituais, ofertas exclusivas e acesso antecipado a novidades.</p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            className="flex-1 bg-white dark:bg-background-dark border border-gray-200 dark:border-white/10 rounded-lg px-6 py-4 focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="O seu endereço de e-mail"
            type="email"
            required
          />
          <button className="bg-black dark:bg-white text-white dark:text-black font-bold px-10 py-4 rounded-lg hover:opacity-80 transition-opacity whitespace-nowrap">
            Subscrever
          </button>
        </form>
        <p className="text-[10px] opacity-40 mt-4 uppercase tracking-widest">Privacidade primeiro. Cancele a qualquer momento.</p>
      </div>
    </section>
  );
};

export default Newsletter;
