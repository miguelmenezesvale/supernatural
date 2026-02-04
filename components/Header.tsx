
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efeito para mudar o estilo do menu ao fazer scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fechar menu mobile ao mudar de página
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: 'Produtos', path: '/produtos' },
    { label: 'Coleções', path: '/colecoes' },
    { label: 'Blog', path: '/blog' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Contacto', path: '/contacto' },
  ];

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'translate-y-[-32px]' : ''}`}>
      {/* Announcement Bar */}
      <div className="bg-primary text-white text-[10px] py-2 px-6 text-center font-bold uppercase tracking-[0.2em]">
        Portes grátis em encomendas superiores a 50€ • Entrega em 24/48h
      </div>

      <header className={`transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/95 dark:bg-background-dark/95 backdrop-blur-md py-3 shadow-sm border-gray-100 dark:border-white/5' 
          : 'bg-sand dark:bg-[#1c221d] py-5 border-transparent'
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 lg:px-20 flex items-center justify-between">
          
          {/* Left Section: Menu Toggle + Logo grouped tightly */}
          <div className="flex items-center">
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:text-primary transition-colors text-[#131811] dark:text-white mr-1"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>

            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="text-primary size-7 md:size-8 transition-transform duration-500 group-hover:rotate-12">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" fill="currentColor"></path>
                </svg>
              </div>
              <h1 className="serif-heading text-xl md:text-2xl font-bold tracking-tight text-[#131811] dark:text-white">Supernatural</h1>
            </Link>
          </div>

          {/* Centered Navigation (Desktop only) */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-[11px] font-bold tracking-[0.25em] hover:text-primary transition-all uppercase relative py-1 group ${
                  location.pathname === item.path ? 'text-primary' : 'text-[#131811] dark:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${location.pathname === item.path ? 'scale-x-100' : ''}`}></span>
              </Link>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1 lg:gap-6">
            <div className="relative hidden xl:flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-gray-400 text-lg">search</span>
              <input
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className={`bg-white dark:bg-[#25331f] border border-gray-100 dark:border-white/5 rounded-full py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-primary transition-all duration-500 outline-none ${isSearchFocused ? 'w-64' : 'w-40'}`}
                placeholder="Explorar..."
                type="text"
              />
            </div>
            
            <div className="flex items-center gap-0.5 md:gap-1">
              <Link to="/entrar" className="p-2 hover:bg-primary/10 rounded-full transition-colors group">
                <span className="material-symbols-outlined text-[22px] group-hover:text-primary text-[#131811] dark:text-white">person</span>
              </Link>
              <Link to="/carrinho" className="p-2 hover:bg-primary/10 rounded-full transition-colors group relative">
                <span className="material-symbols-outlined text-[22px] group-hover:text-primary text-[#131811] dark:text-white">shopping_bag</span>
                <span className="absolute top-1.5 right-1.5 size-4 bg-primary text-white text-[9px] flex items-center justify-center rounded-full font-bold shadow-sm">0</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'visible' : 'invisible'}`}>
        {/* Overlay */}
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
        
        {/* Drawer Content */}
        <div className={`absolute left-0 top-0 bottom-0 w-[80%] max-w-sm bg-white dark:bg-background-dark shadow-2xl transition-transform duration-500 flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="serif-heading text-xl">Menu</h2>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <nav className="flex-1 p-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-lg font-bold uppercase tracking-widest hover:text-primary transition-colors flex items-center justify-between group"
              >
                {item.label}
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward_ios</span>
              </Link>
            ))}
          </nav>

          <div className="p-8 border-t border-gray-100 dark:border-white/5 space-y-4">
            <Link to="/entrar" className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest opacity-70">
              <span className="material-symbols-outlined">person</span>
              Minha Conta
            </Link>
            <div className="flex gap-4 pt-4 grayscale opacity-50">
               <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
               <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MC" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
