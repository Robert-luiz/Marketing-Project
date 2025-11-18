
import React from 'react';
import { WHATSAPP_LINK } from '../constants/constantWhatsapp';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            <a href="#" className="text-2xl font-bold text-white tracking-tight">
              Robert Luiz
            </a>
          </div>
          <div className="hidden md:block">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 transition-colors"
            >
              Fale Comigo no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
