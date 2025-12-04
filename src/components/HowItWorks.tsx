import { UserPlus, Search, Link2, CheckCircle, Send, Zap } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Cadastre-se',
    description: 'Crie sua conta em segundos',
    color: 'from-purple-600 to-purple-700',
  },
  {
    icon: Search,
    title: 'Escolha o Serviço',
    description: 'Selecione o que você precisa entre nossas diversas opções',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Link2,
    title: 'Cole a URL',
    description: 'Insira o link da conta/post/site que deseja impulsionar',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: CheckCircle,
    title: 'Confirme',
    description: 'Verifique os detalhes do seu pedido',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Send,
    title: 'Envie',
    description: 'Finalize o pedido',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Zap,
    title: 'Entrega Imediata',
    description: 'Começamos a trabalhar imediatamente',
    color: 'from-yellow-500 to-yellow-600',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Como Funciona
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Apenas 6 passos simples para começar a impulsionar suas redes sociais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {index + 1}
                </div>

                <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
