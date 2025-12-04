import { ArrowRight, Instagram, Facebook, Youtube, Twitter, TrendingUp, Mail, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    const savedPassword = localStorage.getItem('rememberedPassword');
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);


  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-20 pb-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <TrendingUp className="w-4 h-4 mr-2" />
            Plataforma #1 do Mundo
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            O Painel SMM{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              #1 do Mundo!
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Revolucione seu crescimento nas mídias sociais com a plataforma mais rápida e acessível.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-3xl p-8" style={{
            background: '#F8F8F8',
            transform: 'perspective(1200px) rotateY(-1.5deg) rotateX(0.5deg)',
            boxShadow: '12px 12px 24px rgba(0, 0, 0, 0.1), -12px -12px 24px rgba(255, 255, 255, 0.9)',
          }}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Entrar</h2>

            <div className="space-y-4 mb-6">
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none transition-all"
                  style={{
                    background: '#F8F8F8',
                    borderRadius: '50px',
                    boxShadow: 'inset 6px 6px 12px rgba(0, 0, 0, 0.1), inset -6px -6px 12px rgba(255, 255, 255, 0.9)',
                    border: 'none',
                  }}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none transition-all"
                  style={{
                    background: '#F8F8F8',
                    borderRadius: '50px',
                    boxShadow: 'inset 6px 6px 12px rgba(0, 0, 0, 0.1), inset -6px -6px 12px rgba(255, 255, 255, 0.9)',
                    border: 'none',
                  }}
                />
              </div>
            </div>
            <div className="flex items-center mb-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-5 h-5 rounded"
                  style={{
                    accentColor: '#673AB7',
                  }}
                />
                <span className="ml-2 text-gray-700 font-medium">Lembrar email e senha</span>
              </label>
            </div>

            <button
              onClick={() => navigate('/login')}
              className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200 mb-4"
              style={{
                background: '#673AB7',
                borderRadius: '50px',
                boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
                border: 'none',
              }}>
              ENTRAR
            </button>

            <button
              onClick={() => navigate('/register')}
              className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200"
              style={{
                background: '#1A237E',
                borderRadius: '50px',
                boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
                border: 'none',
              }}>
              CRIAR CONTA
            </button>

            <p className="text-center text-gray-700 text-sm mt-4">
              <button
                onClick={() => navigate('/forgot-password')}
                className="font-medium hover:underline"
                style={{ color: '#673AB7' }}
              >
                Esqueceu sua senha?
              </button>
            </p>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>

              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                    <Instagram className="w-12 h-12 text-pink-500 mb-3" />
                    <div className="text-2xl font-bold text-gray-800">2.5M+</div>
                    <div className="text-sm text-gray-600">Instagram</div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                    <Youtube className="w-12 h-12 text-red-500 mb-3" />
                    <div className="text-2xl font-bold text-gray-800">1.8M+</div>
                    <div className="text-sm text-gray-600">YouTube</div>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                  <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                    <Facebook className="w-12 h-12 text-blue-600 mb-3" />
                    <div className="text-2xl font-bold text-gray-800">3.2M+</div>
                    <div className="text-sm text-gray-600">Facebook</div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                    <Twitter className="w-12 h-12 text-black mb-3" />
                    <div className="text-2xl font-bold text-gray-800">1.5M+</div>
                    <div className="text-sm text-gray-600">TikTok</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => navigate('/register')}
            className="group bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center justify-center"
          >
            CADASTRE-SE AGORA
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-gray-200 hover:border-purple-600 hover:text-purple-600 transform hover:scale-105 transition-all duration-200">
            Ver Preços
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md border border-gray-100">
            <div className="text-2xl font-bold text-purple-600 mb-1">0.14s</div>
            <div className="text-sm text-gray-600">Por pedido</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md border border-gray-100">
            <div className="text-2xl font-bold text-blue-600 mb-1">220M+</div>
            <div className="text-sm text-gray-600">Pedidos feitos</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md border border-gray-100">
            <div className="text-2xl font-bold text-green-600 mb-1">R$ 0,001</div>
            <div className="text-sm text-gray-600">Por 1K</div>
          </div>
        </div>
      </div>
    </section>
  );
}
