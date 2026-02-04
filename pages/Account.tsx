
import React from 'react';

const Account: React.FC = () => {
  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-20 py-12 md:py-20">
      <div className="mb-12">
        <h2 className="serif-heading text-4xl md:text-5xl mb-2">Bem-vinda, Maria</h2>
        <p className="body-sans opacity-60">Gerencie a sua conta, acompanhe encomendas e veja os seus favoritos.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3">
          <nav className="flex flex-col gap-1">
            <button className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-white/5 text-primary font-bold rounded-lg shadow-sm border border-gray-100 dark:border-white/5 transition-all">
              <span className="material-symbols-outlined text-xl">account_circle</span>
              <span className="text-sm uppercase tracking-wider">Minha Conta</span>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 hover:bg-white dark:hover:bg-white/5 rounded-lg transition-all group">
              <span className="material-symbols-outlined text-xl text-gray-400 group-hover:text-primary">package_2</span>
              <span className="text-sm uppercase tracking-wider opacity-70">Encomendas</span>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 hover:bg-white dark:hover:bg-white/5 rounded-lg transition-all group">
              <span className="material-symbols-outlined text-xl text-gray-400 group-hover:text-primary">local_shipping</span>
              <span className="text-sm uppercase tracking-wider opacity-70">Acompanhar Envio</span>
            </button>
          </nav>
        </aside>

        <section className="lg:col-span-9 space-y-12">
          <div className="bg-white dark:bg-white/5 p-8 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">Encomenda Atual</span>
                <h3 className="serif-heading text-2xl">Acompanhar Envio #SN-82910</h3>
              </div>
              <div className="bg-sage/40 dark:bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Em Trânsito
              </div>
            </div>
            {/* Tracking Status */}
            <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-0 mt-8">
              <div className="flex flex-col items-center flex-1 text-center relative px-2">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center z-10 mb-3">
                  <span className="material-symbols-outlined text-xl">check</span>
                </div>
                <h4 className="text-xs font-bold uppercase mb-1">Confirmado</h4>
              </div>
              <div className="flex flex-col items-center flex-1 text-center relative px-2">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center z-10 mb-3">
                  <span className="material-symbols-outlined text-xl">inventory_2</span>
                </div>
                <h4 className="text-xs font-bold uppercase mb-1">Processado</h4>
              </div>
              <div className="flex flex-col items-center flex-1 text-center relative px-2">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center z-10 mb-3 ring-4 ring-primary/20">
                  <span className="material-symbols-outlined text-xl">local_shipping</span>
                </div>
                <h4 className="text-xs font-bold uppercase mb-1">Em Trânsito</h4>
              </div>
              <div className="flex flex-col items-center flex-1 text-center relative px-2">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 text-gray-400 flex items-center justify-center z-10 mb-3">
                  <span className="material-symbols-outlined text-xl">home</span>
                </div>
                <h4 className="text-xs font-bold uppercase mb-1 opacity-50">Entregue</h4>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-white/5">
              <h3 className="serif-heading text-2xl">Encomendas Recentes</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 dark:bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold opacity-50">
                  <tr>
                    <th className="px-8 py-5">Nº Encomenda</th>
                    <th className="px-8 py-5">Data</th>
                    <th className="px-8 py-5">Estado</th>
                    <th className="px-8 py-5">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  <tr className="hover:bg-gray-50/30 dark:hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6 font-medium text-sm">#SN-82910</td>
                    <td className="px-8 py-6 text-sm opacity-60">12 Out, 2024</td>
                    <td className="px-8 py-6 text-primary text-[11px] font-bold uppercase">Em Processamento</td>
                    <td className="px-8 py-6 font-bold text-sm">124.00€</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Account;
