
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';

const Checkout: React.FC = () => {
  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <div className="mb-10">
            <h2 className="serif-heading text-3xl mb-2">Finalizar Pedido</h2>
            <p className="text-sm opacity-60">Por favor, preencha os seus dados de envio e pagamento.</p>
          </div>
          <form className="space-y-10">
            <section>
              <h3 className="font-bold text-xs uppercase tracking-widest mb-6 pb-2 border-b border-gray-100 dark:border-white/5">Contacto</h3>
              <input className="w-full bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm outline-none" placeholder="E-mail" type="email" />
            </section>
            <section>
              <h3 className="font-bold text-xs uppercase tracking-widest mb-6 pb-2 border-b border-gray-100 dark:border-white/5">Endereço de Entrega</h3>
              <div className="grid grid-cols-2 gap-4">
                <input className="bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm" placeholder="Nome" type="text" />
                <input className="bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm" placeholder="Apelido" type="text" />
                <input className="col-span-2 bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm" placeholder="Morada" type="text" />
                <input className="bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm" placeholder="Código Postal" type="text" />
                <input className="bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 rounded-lg p-3 text-sm" placeholder="Cidade" type="text" />
              </div>
            </section>
            <div className="pt-6">
              <button className="w-full bg-primary text-white py-5 rounded-lg font-bold text-base hover:bg-primary-dark transition-all shadow-lg uppercase tracking-widest">
                Finalizar Compra
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-white/5 rounded-2xl p-8 border border-gray-100 dark:border-white/10 sticky top-32">
            <h3 className="serif-heading text-2xl mb-8">Resumo do Pedido</h3>
            <div className="space-y-6 mb-8">
              {MOCK_PRODUCTS.slice(0, 2).map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative size-20 bg-sage rounded-lg overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold size-5 flex items-center justify-center rounded-full">1</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold mb-1">{item.name}</h4>
                    <p className="text-xs opacity-60">Pack Normal</p>
                  </div>
                  <span className="text-sm font-bold">{item.price.toFixed(2)}€</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-white/10">
              <div className="flex justify-between text-sm">
                <span className="opacity-60">Subtotal</span>
                <span>77.90€</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-4">
                <span>Total</span>
                <span className="text-primary">77.90€</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
