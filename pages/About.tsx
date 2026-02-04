
import React from 'react';
import Newsletter from '../components/Newsletter';

const About: React.FC = () => {
  return (
    <main>
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img className="absolute inset-0 w-full h-full object-cover opacity-80" src="https://picsum.photos/seed/forest/1920/1080" alt="Sobre Nós" />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="serif-heading text-6xl md:text-8xl mb-6 italic">A Nossa Essência</h1>
          <p className="text-xl md:text-2xl font-light tracking-wide">Pureza botânica para o mundo moderno.</p>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">O Manifesto</span>
            <h2 className="serif-heading text-4xl md:text-5xl leading-tight">Acreditamos que a natureza detém todas as respostas.</h2>
            <div className="body-sans text-lg opacity-70 leading-relaxed space-y-6">
              <p>A SuperNatural nasceu do desejo de reconetar o ser humano com o poder regenerador das plantas. Numa era de processamento excessivo, escolhemos o caminho da integridade.</p>
              <p>Cada produto na nossa curadoria é testado, verificado e amado pela nossa equipa antes de chegar até si. Não vendemos apenas suplementos; oferecemos rituais de longevidade.</p>
            </div>
          </div>
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img className="w-full h-full object-cover" src="https://picsum.photos/seed/alchemist/800/1000" alt="Alquimia" />
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-32 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="space-y-4">
            <h3 className="serif-heading text-5xl">100%</h3>
            <p className="uppercase tracking-widest text-xs font-bold opacity-70">Ingredientes Naturais</p>
          </div>
          <div className="space-y-4">
            <h3 className="serif-heading text-5xl">0%</h3>
            <p className="uppercase tracking-widest text-xs font-bold opacity-70">Aditivos Sintéticos</p>
          </div>
          <div className="space-y-4">
            <h3 className="serif-heading text-5xl">24k+</h3>
            <p className="uppercase tracking-widest text-xs font-bold opacity-70">Vidas Impactadas</p>
          </div>
        </div>
      </section>
      <Newsletter />
    </main>
  );
};

export default About;
