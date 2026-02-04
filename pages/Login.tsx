
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen flex items-center justify-center py-20 px-6 bg-sand dark:bg-background-dark">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="text-primary size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h1 className="serif-heading text-3xl font-bold tracking-tight">Supernatural</h1>
          </Link>
          <h2 className="serif-heading text-4xl mb-4">{isLogin ? 'Bem-vindo de volta' : 'Criar Conta'}</h2>
          <p className="opacity-60 text-sm">{isLogin ? 'Inicie sessão para gerir os seus rituais.' : 'Junte-se ao nosso círculo de bem-estar.'}</p>
        </div>

        <div className="bg-white dark:bg-white/5 p-8 md:p-10 rounded-3xl shadow-xl border border-white/20">
          <form className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Nome Completo</label>
                <input className="w-full bg-sand/30 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all text-sm" type="text" />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">E-mail</label>
              <input className="w-full bg-sand/30 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all text-sm" type="email" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Palavra-passe</label>
                {isLogin && <button className="text-[10px] uppercase font-bold text-primary">Esqueceu-se?</button>}
              </div>
              <input className="w-full bg-sand/30 dark:bg-black/20 border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all text-sm" type="password" />
            </div>
            <button className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
              {isLogin ? 'Entrar' : 'Registar'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-100 dark:border-white/5 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs font-bold uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
            >
              {isLogin ? 'Não tem conta? Registe-se' : 'Já tem conta? Inicie sessão'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
