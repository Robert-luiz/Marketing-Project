import React from 'react';
import { WHATSAPP_LINK } from '../constants/constantWhatsapp';
import { WhatsAppIcon } from './Icons';

const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg transform hover:scale-110 transition-transform duration-300 ease-in-out"
      aria-label="Contact me on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
};

export default FloatingWhatsAppButton;