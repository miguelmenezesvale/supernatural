
import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS, SHOPIFY_CONFIG } from '../constants';
import { fetchShopifyProducts } from '../shopifyService';
import { Product } from '../types';
import Newsletter from '../components/Newsletter';

const CollectionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>(id ? id.toLowerCase() : 'todos');

  const categories = ['Todos', 'Cardiovascular', 'Bem-estar', 'Memória', 'Imunidade', 'Cuidados de Pele'];

  useEffect(() => {
    async function loadRealData() {
      if (SHOPIFY_CONFIG.storefrontAccessToken !== 'COLE_AQUI_O_SEU_TOKEN') {
        setIsLoading(true);
        const realProducts = await fetchShopifyProducts();
        if (realProducts.length > 0) {
          setProducts(realProducts);
        }
        setIsLoading(false);
      }
    }
    loadRealData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'todos') return products;
    return products.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());
  }, [activeFilter, products]);

  const displayTitle = activeFilter === 'todos' ? 'Todos os Produtos' : categories.find(c => c.toLowerCase() === activeFilter.toLowerCase()) || activeFilter;

  return (
    <main>
      <header className="py-20 px-6 lg:px-20 bg-sand dark:bg-[#1c221d] border-b border-gray-100 dark:border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <nav className="mb-8">
            <ul className="flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-40 font-bold">
              <li><Link to="/">Início</Link></li>
              <li>/</li>
              <li><Link to="/produtos">Loja</Link></li>
              <li>/</li>
              <li className="text-primary">{displayTitle}</li>
            </ul>
          </nav>
          <h1 className="serif-heading text-5xl md:text-6xl mb-6">{displayTitle}</h1>
          <p className="body-sans text-lg opacity-60 max-w-2xl leading-relaxed">
            Explora a nossa seleção curada, formulada com os melhores ingredientes da natureza para o seu bem-estar integral.
          </p>
        </div>
      </header>

      {/* Quick Filter Bar */}
      <div className="bg-white dark:bg-background-dark border-b border-gray-100 dark:border-white/5 sticky top-[104px] z-40 overflow-x-auto no-scrollbar">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-4 flex items-center gap-4 whitespace-nowrap">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 mr-4">Filtrar por Categoria:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat.toLowerCase())}
              className={`px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all border ${
                activeFilter === cat.toLowerCase()
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                  : 'bg-transparent text-gray-400 border-gray-100 dark:border-white/5 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3 space-y-10">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-[0.2em] mb-6">Refinar Busca</h3>
            <div className="space-y-4">
              {['Disponibilidade', 'Preço', 'Preocupação'].map(filter => (
                <details key={filter} className="group border-b border-gray-100 dark:border-white/5 pb-4">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium list-none">
                    {filter}
                    <span className="material-symbols-outlined text-sm transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="pt-4 space-y-2">
                    <label className="flex items-center gap-3 text-sm opacity-70 cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                      Opção Exemplo
                    </label>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9">
          <div className="flex justify-between items-center mb-10 text-xs uppercase tracking-widest font-bold opacity-50">
            <span>{isLoading ? 'A carregar...' : `${filteredProducts.length} Produtos encontrados`}</span>
            <select className="bg-transparent border-none focus:ring-0 cursor-pointer">
              <option>Ordenar por: Destaques</option>
              <option>Preço: Baixo a Alto</option>
              <option>Preço: Alto a Baixo</option>
            </select>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <Link key={product.id} to={`/produto/${product.id}`} className="group">
                  <div className="aspect-[4/5] bg-sage rounded-xl overflow-hidden mb-4 relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h4 className="font-bold text-base mb-1 group-hover:text-primary transition-colors">{product.name}</h4>
                  <p className="text-xs opacity-50 mb-2 uppercase tracking-widest">{product.category}</p>
                  <p className="font-bold text-primary">{product.price.toFixed(2)}€</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <span className="material-symbols-outlined text-5xl opacity-20 mb-4">search_off</span>
              <p className="opacity-40 serif-heading text-2xl">Nenhum produto nesta categoria.</p>
            </div>
          )}
        </section>
      </div>
      <Newsletter />
    </main>
  );
};

export default CollectionDetail;
