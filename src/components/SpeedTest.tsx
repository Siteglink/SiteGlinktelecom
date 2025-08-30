import React from 'react';
import { Gauge } from 'lucide-react';

const SpeedTest = () => {
  const handleSpeedTest = () => {
    window.open('https://www.speedtest.net/pt', '_blank');
  };

  return (
    <section id="teste-velocidade" className="bg-[#f5f5f5] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
          <div className="w-20 h-20 bg-[#1c9590] rounded-full flex items-center justify-center mb-8 mx-auto">
            <Gauge className="text-white" size={40} />
          </div>
          <h2 className="text-3xl font-bold text-[#25577c] mb-6">
            Teste sua Velocidade
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Teste agora a velocidade da sua internet
          </p>
          <button
            onClick={handleSpeedTest}
            className="bg-[#1c9590] text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-[#157570] transition-colors"
          >
            Fazer Teste de Velocidade
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpeedTest;