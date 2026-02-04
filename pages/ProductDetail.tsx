
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS, SHOPIFY_CONFIG } from '../constants';
import { fetchShopifyProductById, createCheckout } from '../shopifyService';
import { Product } from '../types';
import Newsletter from '../components/Newsletter';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isBuying, setIsBuying] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      if (id) {
        if (SHOPIFY_CONFIG.storefrontAccessToken !== 'COLE_AQUI_O_SEU_TOKEN') {
          const real = await fetchShopifyProductById(id);
          if (real) {
            setProduct(real);
            return;
          }
        }
        // Fallback for mock or failed fetch
        const mock = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
        setProduct(mock);
      }
    }
    loadProduct();
  }, [id]);

  const handleBuyNow = async () => {
    if (!product?.variantId) {
      alert("Este produto não tem variantes configuradas no Shopify.");
      return;
    }
    setIsBuying(true);
    const checkoutUrl = await createCheckout(product.variantId, quantity);
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    } else {
      alert("Erro ao criar checkout. Tente novamente.");
    }
    setIsBuying(false);
  };

  if (!product) return <div className="py-20 text-center uppercase tracking-widest font-bold opacity-30">A carregar...</div>;

  return (
    <main>
      <nav className="max-w-[1440px] mx-auto px-6 lg:px-20 py-8">
        <ul className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50">
          <li><Link className="hover:text-primary transition-colors" to="/">Início</Link></li>
          <li className="flex items-center gap-2"><span className="text-[10px]">/</span> <Link className="hover:text-primary transition-colors" to="/produtos">Loja</Link></li>
          <li className="flex items-center gap-2 text-primary font-bold"><span className="text-[10px] text-black/50">/</span> {product.name}</li>
        </ul>
      </nav>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <div className="aspect-square bg-sand dark:bg-white/5 rounded-2xl overflow-hidden group">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`aspect-square bg-sand dark:bg-white/5 rounded-lg overflow-hidden border ${i === 1 ? 'border-primary' : 'border-transparent'}`}>
                <img src={product.image} alt="Thumb" className="w-full h-full object-cover cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="mb-8 border-b border-gray-100 dark:border-white/5 pb-8">
            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">{product.tag || 'Essencial'}</span>
            <h1 className="serif-heading text-4xl md:text-5xl mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl font-medium">{product.price.toFixed(2)}€</span>
              <span className="text-xs bg-sage/50 dark:bg-primary/20 text-primary px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                {product.inStock ? 'Em Stock' : 'Esgotado'}
              </span>
            </div>
            <p className="body-sans text-lg opacity-70 font-light leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-50">Quantidade</label>
                <div className="flex items-center border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden w-fit bg-white dark:bg-transparent">
                  <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="px-4 py-3 min-w-[3rem] text-center font-medium border-x border-gray-100 dark:border-white/5">{quantity}</span>
                  <button onClick={() => setQuantity(q => q+1)} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>
            </div>
            <button 
              onClick={handleBuyNow}
              disabled={isBuying || !product.inStock}
              className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/10 flex items-center justify-center gap-3 group disabled:opacity-50"
            >
              <span className="material-symbols-outlined">payments</span>
              {isBuying ? 'A Processar...' : 'Comprar Agora'}
            </button>
          </div>

          <div className="border-t border-gray-100 dark:border-white/5">
            <details className="group border-b border-gray-100 dark:border-white/5 py-5" open>
              <summary className="flex justify-between items-center cursor-pointer font-bold uppercase tracking-widest text-[11px] list-none">
                Como Usar
                <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
              </summary>
              <div className="pt-4 text-sm opacity-70 leading-relaxed font-light space-y-2">
                <p>Consulte as instruções na embalagem para a dosagem recomendada. Em caso de dúvida, contacte o nosso apoio ao cliente.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
};

export default ProductDetail;
