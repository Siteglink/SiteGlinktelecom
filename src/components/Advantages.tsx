import React from 'react';
import { Zap, Shield, Clock, Wifi, Wrench, Tv } from 'lucide-react';

const Advantages = () => {
  const advantages = [
    {
      icon: Zap,
      title: 'Velocidade Real',
      description: 'Internet com a velocidade que você contratou, garantida 24h por dia'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Conexão segura e protegida para toda sua família'
    },
    {
      icon: Clock,
      title: 'Disponibilidade',
      description: 'Suporte técnico disponível todos os dias da semana'
    },
    {
      icon: Wifi,
      title: 'Wi-Fi 6 Grátis',
      description: 'Roteador Wi-Fi 6 incluso em todos os planos, sem custo adicional'
    },
    {
      icon: Wrench,
      title: 'Instalação Gratuita',
      description: 'Instalação profissional gratuita em sua residência'
    },
    {
      icon: Tv,
      title: 'Apps de TV Inclusos',
      description: 'Canais de TV premium inclusos em todos os planos'
    }
  ];

  return (
    <section className="bg-[#f5f5f5] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#25577c] mb-4">
            Por que escolher a G-Link Telecom?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group cursor-pointer">
              <div className="w-16 h-16 bg-[#1c9590] rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-[#25577c] transition-colors duration-300 group-hover:scale-110">
                <advantage.icon className="text-white transition-transform duration-300 group-hover:rotate-12" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#25577c] text-center mb-4 group-hover:text-[#1c9590] transition-colors duration-300">
                {advantage.title}
              </h3>
              <p className="text-gray-600 text-center group-hover:text-gray-700 transition-colors duration-300">
                {advantage.description}
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-[#1c9590] to-[#25577c] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-4"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;