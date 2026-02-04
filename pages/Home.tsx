
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS, SHOPIFY_CONFIG } from '../constants';
import { fetchShopifyProducts } from '../shopifyService';
import { Product } from '../types';
import Newsletter from '../components/Newsletter';

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(MOCK_PRODUCTS.slice(0, 4));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadFeatured() {
      if (SHOPIFY_CONFIG.storefrontAccessToken !== 'COLE_AQUI_O_SEU_TOKEN' && SHOPIFY_CONFIG.storefrontAccessToken) {
        setLoading(true);
        const real = await fetchShopifyProducts();
        if (real.length > 0) {
          setFeaturedProducts(real.slice(0, 4));
        }
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/30 z-10"></div>
          <img
            className="w-full h-full object-cover scale-105 animate-pulse-slow"
            src="https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Botanical"
          />
        </div>
        <div className="relative z-20 text-center text-white px-6 max-w-4xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.4em] mb-6 block opacity-80">Laboratório de Natureza</span>
          <h2 className="serif-heading text-5xl md:text-8xl mb-8 leading-tight italic">A Pureza do Agora.</h2>
          <p className="body-sans text-lg md:text-xl mb-12 font-light opacity-90 max-w-2xl mx-auto leading-relaxed">
            Suplementos botânicos de alta performance para quem procura longevidade, clareza e equilíbrio absoluto.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/produtos" className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-primary-dark transition-all shadow-xl hover:shadow-primary/30">
              Explorar Loja
            </Link>
            <Link to="/sobre" className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              A Nossa História
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-20 bg-sand dark:bg-[#1c221d] border-b border-gray-100 dark:border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="size-16 rounded-full bg-white dark:bg-white/5 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
            </div>
            <h3 className="font-bold text-xs uppercase tracking-[0.2em]">Foco & Clareza</h3>
            <p className="text-sm opacity-60 max-w-[200px]">Nootrópicos naturais para o seu melhor desempenho.</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="size-16 rounded-full bg-white dark:bg-white/5 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-primary text-3xl">energy_savings_leaf</span>
            </div>
            <h3 className="font-bold text-xs uppercase tracking-[0.2em]">Vitalidade Pura</h3>
            <p className="text-sm opacity-60 max-w-[200px]">Extratos concentrados de fontes sustentáveis.</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="size-16 rounded-full bg-white dark:bg-white/5 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-primary text-3xl">self_improvement</span>
            </div>
            <h3 className="font-bold text-xs uppercase tracking-[0.2em]">Sono Reparador</h3>
            <p className="text-sm opacity-60 max-w-[200px]">Rituais noturnos para uma regeneração profunda.</p>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="py-32 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 text-center md:text-left">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-[10px] mb-3 block">Categorias</span>
            <h2 className="serif-heading text-4xl md:text-5xl italic">Coleções Curadas</h2>
          </div>
          <Link className="text-[11px] font-bold border-b-2 border-primary pb-1 uppercase tracking-widest" to="/colecoes">Ver Todas as Coleções</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[650px]">
          <div className="md:col-span-7 group relative overflow-hidden rounded-3xl bg-sage shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10"></div>
            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=1200" alt="Imunidade" />
            <div className="absolute bottom-10 left-10 z-20">
              <h3 className="text-white text-4xl serif-heading mb-3 italic">Escudo Imunitário</h3>
              <p className="text-white/80 text-sm mb-6 max-w-sm">Proteção natural com Vitamina C lipossomal e Zinco quelatado.</p>
              <Link to="/colecao/imunidade" className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all inline-block">Explorar</Link>
            </div>
          </div>
          <div className="md:col-span-5 grid grid-rows-2 gap-8">
            <div className="relative group overflow-hidden rounded-3xl bg-sand shadow-lg">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" alt="Mente" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <h3 className="text-white text-2xl serif-heading italic">Performance Mental</h3>
              </div>
              <Link to="/colecao/memoria" className="absolute inset-0 z-30"></Link>
            </div>
            <div className="relative group overflow-hidden rounded-3xl bg-sage shadow-lg">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" alt="Bem-estar" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <h3 className="text-white text-2xl serif-heading italic">Bem-Estar Holístico</h3>
              </div>
              <Link to="/colecao/bem-estar" className="absolute inset-0 z-30"></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 lg:px-20 bg-white dark:bg-[#131714]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <span className="text-primary font-bold uppercase tracking-widest text-[10px] mb-3 block">Favoritos da Comunidade</span>
            <h2 className="serif-heading text-4xl md:text-5xl italic">Os nossos Bestsellers</h2>
          </div>
          
          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
               {[1,2,3,4].map(i => <div key={i} className="aspect-[4/5] bg-gray-100 dark:bg-white/5 animate-pulse rounded-2xl"></div>)}
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {featuredProducts.map(product => (
                <div key={product.id} className="group cursor-pointer">
                  <Link to={`/produto/${product.id}`}>
                    <div className="aspect-[4/5] bg-sand dark:bg-white/5 rounded-2xl overflow-hidden mb-6 relative shadow-sm">
                      {product.tag && (
                        <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md text-primary text-[9px] font-bold px-3 py-1.5 rounded-full uppercase z-10 tracking-widest shadow-sm">
                          {product.tag}
                        </div>
                      )}
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        src={product.image}
                        alt={product.name}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
                    </div>
                    <h4 className="font-bold text-base mb-1 group-hover:text-primary transition-colors text-[#131811] dark:text-white uppercase tracking-wider">{product.name}</h4>
                    <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-widest">{product.category}</p>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-lg text-primary">{product.price.toFixed(2)}€</p>
                      <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">arrow_forward</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="mt-20 text-center">
            <Link to="/produtos" className="inline-block border-2 border-primary text-primary px-12 py-4 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all">
              Ver Catálogo Completo
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
};

export default Home;
