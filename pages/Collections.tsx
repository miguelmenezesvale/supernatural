
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_COLLECTIONS } from '../constants';
import Newsletter from '../components/Newsletter';

const Collections: React.FC = () => {
  return (
    <main>
      <section className="pt-20 pb-12 px-6 lg:px-20 text-center bg-sand dark:bg-[#1c221d]">
        <div className="max-w-4xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Explorar</span>
          <h2 className="serif-heading text-5xl md:text-6xl mb-6">Coleções</h2>
          <p className="body-sans text-lg opacity-70 font-light max-w-2xl mx-auto">
            Descubra a nossa curadoria de soluções botânicas, desenhadas para elevar cada aspeto do seu bem-estar diário.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {MOCK_COLLECTIONS.map(coll => (
            <div key={coll.id} className="group relative aspect-[16/10] overflow-hidden rounded-2xl cursor-pointer">
              <img src={coll.image} alt={coll.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-top from-black/60 to-transparent flex flex-col justify-end p-8 md:p-12">
                <h3 className="serif-heading text-white text-3xl md:text-4xl mb-4">{coll.name}</h3>
                <p className="text-white/80 body-sans text-sm md:text-base mb-6 max-w-md">{coll.description}</p>
                <div className="flex">
                  <Link to={`/colecao/${coll.id}`} className="px-6 py-2.5 border border-white/40 text-white text-xs font-bold uppercase tracking-widest rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white hover:text-black transition-all">Explorar</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Newsletter />
    </main>
  );
};

export default Collections;
