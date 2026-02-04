
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';

const Cart: React.FC = () => {
  return (
    <main className="py-20 px-6 lg:px-20 max-w-[1440px] mx-auto">
      <h1 className="serif-heading text-5xl mb-12">O Seu Carrinho</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          <table className="w-full text-left">
            <thead className="border-b border-gray-100 dark:border-white/5 text-[10px] uppercase tracking-widest font-bold opacity-40">
              <tr>
                <th className="pb-6">Produto</th>
                <th className="pb-6 hidden md:table-cell">Quantidade</th>
                <th className="pb-6 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {MOCK_PRODUCTS.slice(0, 2).map(item => (
                <tr key={item.id} className="group">
                  <td className="py-8">
                    <div className="flex gap-6">
                      <div className="size-24 bg-sage rounded-xl overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                        <p className="text-sm opacity-60 mb-4">{item.category}</p>
                        <button className="text-[10px] uppercase font-bold text-red-500/60 hover:text-red-500 transition-colors flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">delete</span> Remover
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="py-8 hidden md:table-cell">
                    <div className="flex items-center border border-gray-100 dark:border-white/5 rounded-lg w-fit">
                      <button className="px-3 py-1 hover:bg-gray-50 dark:hover:bg-white/5">-</button>
                      <span className="px-4 py-1 text-sm font-medium">1</span>
                      <button className="px-3 py-1 hover:bg-gray-50 dark:hover:bg-white/5">+</button>
                    </div>
                  </td>
                  <td className="py-8 text-right font-bold text-lg">
                    {item.price.toFixed(2)}€
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="mt-12">
            <Link to="/produtos" className="inline-flex items-center gap-2 text-sm font-bold opacity-60 hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Continuar a Comprar
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-sand dark:bg-white/5 p-10 rounded-3xl sticky top-32 border border-gray-100 dark:border-white/5">
            <h3 className="serif-heading text-2xl mb-8">Resumo</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm opacity-60">
                <span>Subtotal</span>
                <span>57.90€</span>
              </div>
              <div className="flex justify-between text-sm opacity-60">
                <span>Portes</span>
                <span>Calculados no próximo passo</span>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between font-bold text-xl">
                <span>Total</span>
                <span className="text-primary">57.90€</span>
              </div>
            </div>
            <Link to="/checkout" className="w-full bg-primary text-white py-5 rounded-xl font-bold uppercase tracking-widest text-sm text-center block shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
              Finalizar Compra
            </Link>
            <div className="mt-8 flex items-center justify-center gap-4 opacity-30 grayscale scale-75">
              <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
              <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MC" />
              <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PP" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
