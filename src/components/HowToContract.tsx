import React from 'react';
import { MessageCircle } from 'lucide-react';

const HowToContract = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5574999019572', '_blank');
  };

  return (
    <section id="contratar" className="bg-gradient-to-r from-[#1c9590] to-[#25577c] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white text-center lg:text-left">
            <div className="flex justify-center mb-6">
              <img
                src="https://i.ibb.co/MyL7pdKq/simbolo-whats.png"
                alt="WhatsApp"
                className="w-16 h-16"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              FALE COM UM ATENDENTE!
            </h2>
            <p className="text-xl mb-8 leading-relaxed">
              CLIQUE NO BOTÃO ABAIXO E SERÁ ATENDIDO EM SEGUNDOS.
            </p>
            <button 
              onClick={handleWhatsApp}
              className="bg-white text-[#25577c] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center space-x-3 mx-auto lg:mx-0"
            >
              <MessageCircle size={24} />
              <span>Contratar Agora</span>
            </button>
          </div>
          <div className="flex justify-center">
            <img
              src="https://i.ibb.co/rRDM1vTt/Imagem-sess-o-falar-com-atendente.png"
              alt="Atendente G-Link"
              className="max-w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToContract;