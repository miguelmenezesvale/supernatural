
import React from 'react';

const Contact: React.FC = () => {
  return (
    <main className="bg-sand dark:bg-background-dark min-h-screen py-20 px-6 lg:px-20">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h1 className="serif-heading text-5xl md:text-6xl mb-8">Estamos aqui para ouvir.</h1>
          <p className="body-sans text-lg opacity-60 mb-12 max-w-md">Tem dúvidas sobre um produto ou ritual? A nossa equipa de especialistas botânicos está pronta para ajudar.</p>
          
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="size-12 rounded-full bg-white dark:bg-white/5 flex items-center justify-center border border-gray-100 dark:border-white/5 shrink-0">
                <span className="material-symbols-outlined text-primary">mail</span>
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest mb-2">E-mail</h4>
                <p className="opacity-70 text-lg">geral@supernatural.pt</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="size-12 rounded-full bg-white dark:bg-white/5 flex items-center justify-center border border-gray-100 dark:border-white/5 shrink-0">
                <span className="material-symbols-outlined text-primary">forum</span>
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest mb-2">WhatsApp</h4>
                <p className="opacity-70 text-lg">+351 912 345 678</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 p-10 md:p-16 rounded-3xl shadow-xl border border-white/20">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Nome</label>
                <input className="w-full bg-sand/50 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">E-mail</label>
                <input className="w-full bg-sand/50 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all" type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Assunto</label>
              <select className="w-full bg-sand/50 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all">
                <option>Apoio ao Cliente</option>
                <option>Parcerias</option>
                <option>Imprensa</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Mensagem</label>
              <textarea rows={5} className="w-full bg-sand/50 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all"></textarea>
            </div>
            <button className="w-full bg-primary text-white py-5 rounded-xl font-bold uppercase tracking-widest hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
