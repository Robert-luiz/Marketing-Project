import React from 'react';
import { WHATSAPP_LINK } from '../constants/constantWhatsapp';

const Hero: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-800/20 mask-[linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
       <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-float"></div>
       <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4">
          <span className="bg-clip-text bg-linear-to-r  animate-gradient-x">
            Desenvolvedor de Software
          </span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
          Eu crio sites e sistemas web de alta performance que transformam ideias em realidade digital e impulsionam o seu negócio.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 text-lg font-bold text-white bg-purple-600 rounded-lg shadow-lg shadow-purple-500/30 hover:bg-purple-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50"
        >
          Solicite um Orçamento
        </a>
      </div>
    </section>
  );
};

export default Hero;