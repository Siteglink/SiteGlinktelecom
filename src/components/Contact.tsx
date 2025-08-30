import React from 'react';
import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5574999019572', '_blank');
  };

  return (
    <section id="contato" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#25577c] mb-4">
            Entre em Contato
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#1c9590] rounded-full flex items-center justify-center mb-6 mx-auto">
              <MessageCircle className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#25577c] mb-4">
              WhatsApp
            </h3>
            <p className="text-gray-600 mb-4">+55 74 99901-9572</p>
            <button
              onClick={handleWhatsApp}
              className="bg-[#1c9590] text-white px-6 py-3 rounded-full font-medium hover:bg-[#157570] transition-colors"
            >
              Chamar no WhatsApp
            </button>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-[#1c9590] rounded-full flex items-center justify-center mb-6 mx-auto">
              <Clock className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#25577c] mb-4">
              Horário de Atendimento
            </h3>
            <p className="text-gray-600">
              Segunda a Sexta<br />
              08h às 18h
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-[#1c9590] rounded-full flex items-center justify-center mb-6 mx-auto">
              <MapPin className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#25577c] mb-4">
              Endereço
            </h3>
            <p className="text-gray-600">
              Av. Luiz Alberto Dourado<br />
              de Carvalho, 487<br />
              Jacobina III
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;