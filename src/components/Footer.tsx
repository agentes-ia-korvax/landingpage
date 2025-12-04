import { Instagram, Facebook, Youtube, Twitter, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">ZN</span>
              </div>
              <span className="text-2xl font-bold">DIGITAL</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              A plataforma #1 do mundo para impulsionar suas redes sociais com qualidade e preço imbatível.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors duration-300">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-black transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Serviços</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Instagram</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Facebook</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">TikTok</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">YouTube</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Twitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Telegram</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Recursos</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">API para Revendedores</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Preços</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Termos de Serviço</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Suporte</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-purple-500 mr-3" />
                <a href="mailto:suporte@zndigital.com" className="text-gray-400 hover:text-purple-500 transition-colors">
                  suporte@zndigital.com
                </a>
              </li>
              <li className="text-sm text-gray-400">
                <div className="font-semibold text-white mb-2">Horário de Atendimento Humano:</div>
                <div>Seg a sext: 08 às 22h</div>
                <div>Sab/dom: 08 às 12h</div>
              </li>
            </ul>

            <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-sm text-gray-400 mb-2">Disponível agora:</div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                <span className="text-white font-semibold">Suporte Online</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <div className="text-2xl font-bold text-purple-500 mb-1">220M+</div>
              <div className="text-sm text-gray-400">Pedidos Completos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500 mb-1">100K+</div>
              <div className="text-sm text-gray-400">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500 mb-1">99.8%</div>
              <div className="text-sm text-gray-400">Taxa de Sucesso</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; Copyright ZN Digital 2025. Todos os direitos reservados. Plataforma líder em serviços de marketing digital.
          </p>
        </div>
      </div>
    </footer>
  );
}
