import { UserPlus, CreditCard, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'CADASTRE-SE',
    description: 'Crie sua conta para acessar o painel completo com todos os recursos disponíveis.',
    color: 'from-purple-600 to-purple-700',
    bgColor: 'bg-purple-50',
  },
  {
    number: '02',
    icon: CreditCard,
    title: 'ADICIONE FUNDOS',
    description: 'Deposite fundos de forma fácil e segura. Aceitamos diversos métodos de pagamento para sua conveniência.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    number: '03',
    icon: FileText,
    title: 'CRIE O PEDIDO',
    description: 'Use nosso formulário intuitivo para fazer seu pedido. Resultados começam a aparecer em minutos.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
];

export default function OrderFlow() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Processo de Pedido Simplificado
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Em apenas 3 passos você estará pronto para impulsionar suas redes sociais
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/4 left-full w-full h-1 bg-gradient-to-r from-gray-300 to-gray-200 -translate-x-1/2 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 animate-pulse opacity-50"></div>
                  </div>
                )}

                <div className="relative z-10 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden">
                  <div className={`${step.bgColor} p-8`}>
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    <div className={`inline-block bg-gradient-to-r ${step.color} text-white px-4 py-1 rounded-full text-sm font-bold mb-4`}>
                      {step.number}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                  </div>

                  <div className="p-8">
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 shadow-2xl">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Comece em Menos de 2 Minutos
            </h3>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Não perca tempo com processos complicados. Nossa plataforma foi projetada para ser rápida, simples e eficiente.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-white">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Cadastro rápido sem burocracia</span>
              </li>
              <li className="flex items-center text-white">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Múltiplas opções de pagamento</span>
              </li>
              <li className="flex items-center text-white">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Resultados imediatos após o pedido</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/register')}
              className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-xl"
            >
              CRIAR CONTA GRATUITA
            </button>
          </div>

          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-white font-semibold">Total de Serviços:</span>
                  <span className="text-purple-400 font-bold text-xl">15,000+</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-white font-semibold">Tempo Médio de Entrega:</span>
                  <span className="text-green-400 font-bold text-xl">3 min</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-white font-semibold">Taxa de Sucesso:</span>
                  <span className="text-blue-400 font-bold text-xl">99.8%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-white font-semibold">Clientes Ativos:</span>
                  <span className="text-purple-400 font-bold text-xl">100K+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
