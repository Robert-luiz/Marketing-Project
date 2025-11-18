import React from 'react';
import { WHATSAPP_LINK } from '../constants/constantWhatsapp';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Robert Luiz. Todos os direitos reservados.
          </p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Pronto para começar? Vamos conversar!
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;