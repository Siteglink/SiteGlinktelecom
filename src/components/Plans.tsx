import React from 'react';
import { Tv, Play, Users } from 'lucide-react';

const Plans = () => {
  const handleWhatsApp = (planName: string, price: string) => {
    const message = `Olá! Tenho interesse no ${planName} por ${price}/mês. Gostaria de mais informações!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5574999019572?text=${encodedMessage}`, '_blank');
  };

  const plans = [
    {
      name: 'Plano 300 MEGAS',
      price: 'R$ 69,90',
      download: '300',
      upload: '150',
      description: 'Plano Básico',
      tvApp: 'Top TV Basic',
      tvIcon: Tv,
      color: 'border-gray-300'
    },
    {
      name: 'Plano 500 MEGAS',
      price: 'R$ 79,90',
      download: '500',
      upload: '250',
      description: 'Plano Plus',
      tvApp: 'Top TV Premium',
      tvIcon: Play,
      color: 'border-[#1c9590] ring-2 ring-[#1c9590]'
    },
    {
      name: 'Plano 700 MEGAS',
      price: 'R$ 99,90',
      download: '700',
      upload: '350',
      description: 'Plano Top',
      tvApp: 'Top TV Family',
      tvIcon: Users,
      color: 'border-gray-300'
    }
  ];

  return (
    <section id="planos" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#25577c] mb-4">
            Planos de Internet G-Link Telecom
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-2 ${plan.color}`}>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#25577c] mb-2">
                  {plan.name}
                </h3>
                <div className="text-4xl font-bold text-[#1c9590] mb-2">
                  {plan.price}
                  <span className="text-lg text-gray-600">/mês</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Download:</span>
                  <span className="font-bold text-[#25577c]">{plan.download} Megas</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Upload:</span>
                  <span className="font-bold text-[#25577c]">{plan.upload} Megas</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-[#1c9590]">
                  <plan.tvIcon size={20} />
                  <span className="font-medium">App {plan.tvApp}</span>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <div className="flex items-center text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                  Super Wi-Fi 6
                </div>
                <div className="flex items-center text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                  Instalação grátis
                </div>
                <div className="flex items-center text-green-600">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                  Suporte super rápido
                </div>
              </div>

              <button 
                onClick={() => handleWhatsApp(plan.name, plan.price)}
                className="w-full bg-[#1c9590] text-white py-3 px-6 rounded-full font-medium hover:bg-[#157570] transition-colors"
              >
                Contratar Agora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;