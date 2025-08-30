import React from 'react';
import { ExternalLink, Instagram, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const handleCentralClick = () => {
    window.open('https://glink.sgplocal.com.br/accounts/central/login', '_blank');
  };

  const handleInstagramClick = () => {
    window.open('https://www.instagram.com/g_link_telecom', '_blank');
  };

  return (
    <footer className="bg-[#25577c] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <img
              src="https://i.ibb.co/nMSYx989/Logo-para-site.png"
              alt="G-Link Telecomunicações"
              className="h-12 mb-6 brightness-0 invert"
            />
            <p className="text-gray-300 mb-6">
              Internet de alta velocidade com canais de TV inclusos. 
              Conectando você ao que realmente importa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <div className="space-y-3">
              <a href="#planos" className="block text-gray-300 hover:text-white transition-colors">
                Planos
              </a>
              <a href="#cobertura" className="block text-gray-300 hover:text-white transition-colors">
                Cobertura
              </a>
              <a href="#faq" className="block text-gray-300 hover:text-white transition-colors">
                Suporte
              </a>
              <button
                onClick={handleCentralClick}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <span>Central do Assinante</span>
                <ExternalLink size={16} />
              </button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contatos</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} />
                <span className="text-gray-300">+55 74 99901-9572</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} />
                <span className="text-gray-300 text-sm">glinktelecomunicacoes@gmail.com</span>
              </div>
              <button
                onClick={handleInstagramClick}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <Instagram size={16} />
                <span>@g_link_telecom</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 G-Link Telecomunicações – Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;