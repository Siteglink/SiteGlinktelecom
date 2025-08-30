import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Como funciona o atendimento personalizado e humano?',
      answer: 'Nossa equipe está sempre disponível para atendê-lo de forma personalizada. Você fala direto com nossos atendentes, sem robôs ou sistemas automatizados.'
    },
    {
      question: 'Como recebo minha fatura?',
      answer: 'Você pode receber sua fatura por e-mail, SMS ou acessar diretamente pela Central do Assinante. Também oferecemos a opção de entrega física quando necessário.'
    },
    {
      question: 'Quais datas de vencimento estão disponíveis?',
      answer: 'Oferecemos flexibilidade nas datas de vencimento para melhor se adequar ao seu orçamento. Entre em contato conosco para escolher a data que mais se adequa à sua necessidade.'
    },
    {
      question: 'Quais são as formas de pagamento aceitas?',
      answer: 'Aceitamos PIX, cartão de crédito, cartão de débito e boleto bancário. O PIX oferece desconto e é processado instantaneamente.'
    },
    {
      question: 'Qual a diferença entre upload e download?',
      answer: 'Download é a velocidade para receber dados (assistir vídeos, navegar). Upload é a velocidade para enviar dados (fazer lives, videochamadas, backup).'
    },
    {
      question: 'Qual a velocidade de upload nos planos G-Link?',
      answer: 'Nossos planos incluem:\n\n• 300 Megas + App de TV grátis - R$ 69,90\n• 500 Megas + App de TV - R$ 79,90\n• 700 Megas + App de TV - R$ 99,90\n\nTodos os planos incluem:\n• Instalação grátis\n• Super Wi-Fi 6\n• Suporte super rápido'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-[#f5f5f5] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#25577c] mb-4">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-[#25577c] pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="text-[#1c9590] flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-[#1c9590] flex-shrink-0" size={24} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;