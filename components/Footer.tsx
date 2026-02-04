
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-[#f2f4f0] dark:border-white/5 pt-24 pb-12 px-6 lg:px-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          
          {/* Brand Info */}
          <div className="md:col-span-4 lg:col-span-5">
            <div className="flex items-center gap-2 mb-8">
              <div className="text-primary size-6">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" fill="currentColor"></path>
                </svg>
              </div>
              <h2 className="serif-heading text-2xl font-bold tracking-tight">Supernatural</h2>
            </div>
            <p className="body-sans text-lg opacity-60 leading-relaxed max-w-sm mb-10 italic">
              "A beleza de viver em harmonia com os ciclos da natureza, traduzida em rituais diários de bem-estar."
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="opacity-40 hover:opacity-100 hover:text-primary transition-all">
                <svg className="size-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="opacity-40 hover:opacity-100 hover:text-primary transition-all">
                <svg className="size-5 fill-current" viewBox="0 0 24 24"><path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.231-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.13 8.13 0 0 1-2.019 2.083z"/></svg>
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold text-[10px] uppercase tracking-[0.3em] mb-8 text-[#131811] dark:text-white">Shop</h4>
              <ul className="flex flex-col gap-5 text-[13px] opacity-70">
                <li><Link className="hover:text-primary transition-colors" to="/colecoes">Coleções</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/produtos">Bestsellers</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/produtos">Novidades</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/produtos">Ofertas</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[10px] uppercase tracking-[0.3em] mb-8 text-[#131811] dark:text-white">Explorar</h4>
              <ul className="flex flex-col gap-5 text-[13px] opacity-70">
                <li><Link className="hover:text-primary transition-colors" to="/sobre">A Nossa História</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/blog">Diário Botânico</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/sobre">Sustentabilidade</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/contacto">Parcerias</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[10px] uppercase tracking-[0.3em] mb-8 text-[#131811] dark:text-white">Suporte</h4>
              <ul className="flex flex-col gap-5 text-[13px] opacity-70">
                <li><Link className="hover:text-primary transition-colors" to="/faq">Perguntas Frequentes</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/contacto">Contacto</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/legal">Envios e Devoluções</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/legal">Termos de Serviço</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-[#f2f4f0] dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[11px] uppercase tracking-widest font-bold opacity-40">
            <p>© 2024 Supernatural.pt</p>
            <span className="hidden md:inline">•</span>
            <div className="flex gap-4">
              <Link to="/legal" className="hover:text-primary transition-colors">Privacidade</Link>
              <Link to="/legal" className="hover:text-primary transition-colors">Cookies</Link>
            </div>
          </div>

          <div className="flex items-center gap-5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
            <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
            <img className="h-5" src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
            <div className="h-3 w-[1px] bg-gray-300 mx-1"></div>
            <span className="text-[10px] font-bold text-primary tracking-widest">MB WAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
