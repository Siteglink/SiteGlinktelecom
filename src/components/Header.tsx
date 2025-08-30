import React, { useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Planos', href: '#planos' },
    { label: 'Como Contratar', href: '#contratar' },
    { label: 'Teste de Velocidade', href: '#teste-velocidade' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleCentralClick = () => {
    window.open('https://glink.sgplocal.com.br/accounts/central/login', '_blank');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 py-2">
            <img
              src="https://i.ibb.co/nMSYx989/Logo-para-site.png"
              alt="G-Link Telecomunicações"
              className="h-8 sm:h-10"
            />
          </div>

          {/* Mobile Central do Assinante Button and Menu */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={handleCentralClick}
              className="bg-[#1c9590] text-white px-3 py-1.5 rounded-full text-xs font-medium hover:bg-[#157570] transition-colors flex items-center space-x-1"
            >
              <span>Central do Assinante</span>
              <ExternalLink size={12} />
            </button>
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#1c9590] p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <nav className="flex space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 hover:text-[#1c9590] px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              onClick={handleCentralClick}
              className="bg-[#1c9590] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#157570] transition-colors flex items-center space-x-2"
            >
              <span>Central do Assinante</span>
              <ExternalLink size={16} />
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-[#1c9590] text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  handleCentralClick();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left bg-[#1c9590] text-white px-3 py-2 rounded-full text-sm font-medium hover:bg-[#157570] transition-colors flex items-center space-x-2 mt-4"
              >
                <span>Central do Assinante</span>
                <ExternalLink size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;