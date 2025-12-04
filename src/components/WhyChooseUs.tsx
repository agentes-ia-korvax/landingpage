import { DollarSign, Shield, UserX, Zap, Target, Headphones, Code, TrendingDown, Layout, Clock, MessageCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: DollarSign,
    title: 'Painel de Revenda Mais Barato',
    description: 'Os melhores preços do mercado para revender',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Shield,
    title: 'Pagamento Seguro e Confiável',
    description: 'Transações 100% seguras e protegidas',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: UserX,
    title: 'Anonimato Total',
    description: 'Suas compras são completamente anônimas',
    color: 'from-gray-700 to-gray-900',
  },
  {
    icon: Zap,
    title: 'Painel SMM Instantâneo',
    description: 'Sem falhas, sempre disponível 24/7',
    color: 'from-yellow-500 to-purple-600',
  },
  {
    icon: Target,
    title: 'IA para Segmentação',
    description: 'Tecnologia avançada para alcançar o público certo',
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: Headphones,
    title: 'Equipe de Suporte Dedicada',
    description: 'Time especializado pronto para ajudar',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    icon: Code,
    title: 'Suporte a API',
    description: 'API completa para revendedores',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: TrendingDown,
    title: 'Preços Inacreditáveis',
    description: 'Os preços mais baixos que você vai encontrar',
    color: 'from-red-500 to-pink-600',
  },
  {
    icon: Layout,
    title: 'Dashboard Amigável',
    description: 'Interface intuitiva e otimizada',
    color: 'from-teal-500 to-green-600',
  },
  {
    icon: Clock,
    title: 'Entrega em Minutos',
    description: 'Processamento super rápido dos pedidos',
    color: 'from-orange-500 to-red-600',
  },
  {
    icon: MessageCircle,
    title: 'Suporte 24/7',
    description: 'Atendimento sempre disponível',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Award,
    title: 'Garantia de Qualidade',
    description: 'Serviços premium testados e aprovados',
    color: 'from-yellow-600 to-purple-600',
  },
];

export default function WhyChooseUs() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Por Que Nos Escolher
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos a plataforma líder em SMM com recursos incomparáveis e o melhor custo-benefício do mercado
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200/50 backdrop-blur-sm overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/5 group-hover:to-white/10 transition-all duration-500"></div>

                <div className={`relative w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-125 transition-transform duration-500 shadow-lg group-hover:shadow-xl`}>
                  <Icon className="w-7 h-7 text-white" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>
                </div>

                <h3 className="relative text-lg font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-600 transition-all duration-300">
                  {feature.title}
                </h3>

                <p className="relative text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-20 group-hover:h-[2px] transition-all duration-500" style={{ backgroundImage: `linear-gradient(to right, transparent, var(--color-${index % 3}), transparent)` }}></div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-center shadow-2xl">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pronto para Revolucionar suas Redes Sociais?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de clientes satisfeitos e comece a crescer hoje mesmo
          </p>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-xl"
          >
            COMEÇAR AGORA GRÁTIS
          </button>
        </div>
      </div>
    </section>
  );
}
