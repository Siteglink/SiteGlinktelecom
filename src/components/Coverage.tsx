import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Coverage = () => {
  const areas = [
    'Jacobina 3',
    'Morada do Sol',
    'Novo Amanhecer',
    'Lagoa Dourada',
    'Cidade do Ouro (Jacobina 4)',
    'Condomínio Anadissor',
    'Catuaba',
    'Couro Velho',
    'Pontilhão',
    'Malhadinha',
    'Baraúnas'
  ];

  return (
    <section id="cobertura" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-[#1c9590] to-[#25577c] rounded-full flex items-center justify-center mb-6 mx-auto">
            <Navigation className="text-white" size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#25577c] mb-4">
            Cobertura G-Link Telecom
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Levamos internet de alta velocidade para sua região
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 group cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-to-r from-[#1c9590] to-[#25577c] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={20} className="text-white" />
                </div>
                <span className="font-semibold text-[#25577c] group-hover:text-[#1c9590] transition-colors duration-300">
                  {area}
                </span>
                <div className="w-full h-1 bg-gradient-to-r from-[#1c9590] to-[#25577c] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 text-[#1c9590] bg-[#f5f5f5] px-6 py-3 rounded-full">
            <MapPin size={20} />
            <span className="font-medium">Sua região não está na lista? Entre em contato conosco!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;