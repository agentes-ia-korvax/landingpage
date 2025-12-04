import { Instagram, Facebook, Youtube, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const platforms = [
  {
    platform: 'Instagram',
    icon: Instagram,
    color: 'from-pink-500 to-purple-600',
    services: [
      'Likes',
      'Seguidores',
      'Views',
      'Reels',
      'Comentários',
      'Menções',
      'Impressões',
      'Stories',
    ],
  },
  {
    platform: 'Facebook',
    icon: Facebook,
    color: 'from-blue-500 to-blue-700',
    services: [
      'Likes de Página',
      'Comentários',
      'Views de Vídeo',
      'Seguidores',
      'Shares',
      'Curtidas',
      'Reações',
      'Grupos',
    ],
  },
  {
    platform: 'TikTok',
    icon: Video,
    color: 'from-gray-800 to-black',
    services: [
      'Likes',
      'Seguidores',
      'Views',
      'Comentários',
      'Lives',
      'Shares',
      'Favoritos',
      'Downloads',
    ],
  },
  {
    platform: 'YouTube',
    icon: Youtube,
    color: 'from-red-500 to-red-700',
    services: [
      'Views',
      'Inscritos',
      'Likes',
      'Tempo de Exibição',
      'Comentários',
      'Shorts',
      'Lives',
      'Premieres',
    ],
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Serviços para Todas as Plataformas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos serviços de alta qualidade com público-alvo real para as principais redes sociais do mundo
          </p>
        </div>

        <div className="relative overflow-hidden">
          <style>{`
            @keyframes scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-100%);
              }
            }
            @keyframes scroll-reverse {
              0% {
                transform: translateX(-100%);
              }
              100% {
                transform: translateX(0);
              }
            }
            .scrolling-container {
              animation: scroll 40s linear infinite;
            }
            .scrolling-container:hover {
              animation-play-state: paused;
            }
            .scrolling-container-reverse {
              animation: scroll-reverse 40s linear infinite;
            }
            .scrolling-container-reverse:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="overflow-hidden mb-8">
            <div className="scrolling-container flex gap-6 whitespace-nowrap">
              {[...platforms, ...platforms].map((platform, index) => {
                const Icon = platform.icon;
                return (
                  <div
                    key={index}
                    className="flex-shrink-0 w-80 bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {platform.platform}
                    </h3>

                    <div className="grid grid-cols-2 gap-2">
                      {platform.services.map((item, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className={`w-2 h-2 bg-gradient-to-br ${platform.color} rounded-full mr-2`}></div>
                          <span className="font-medium text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => navigate('/register')}
                      className={`mt-6 w-full bg-gradient-to-r ${platform.color} text-white py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                    >
                      Ver Serviços
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="scrolling-container-reverse flex gap-6 whitespace-nowrap">
              {[...platforms, ...platforms].map((platform, index) => {
                const Icon = platform.icon;
                return (
                  <div
                    key={index}
                    className="flex-shrink-0 w-80 bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {platform.platform}
                    </h3>

                    <div className="grid grid-cols-2 gap-2">
                      {platform.services.map((item, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className={`w-2 h-2 bg-gradient-to-br ${platform.color} rounded-full mr-2`}></div>
                          <span className="font-medium text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => navigate('/register')}
                      className={`mt-6 w-full bg-gradient-to-r ${platform.color} text-white py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                    >
                      Ver Serviços
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
