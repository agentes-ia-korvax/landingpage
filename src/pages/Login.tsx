import { Mail, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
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

  const handleLogin = () => {
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email);
      localStorage.setItem('rememberedPassword', password);
    } else {
      localStorage.removeItem('rememberedEmail');
      localStorage.removeItem('rememberedPassword');
    }
    console.log('Login:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4">
      <div className="rounded-3xl p-8 w-full max-w-md" style={{
        background: '#F8F8F8',
        boxShadow: '12px 12px 24px rgba(0, 0, 0, 0.1), -12px -12px 24px rgba(255, 255, 255, 0.9)',
      }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Entrar</h1>
        <p className="text-gray-600 mb-8">Bem-vindo de volta!</p>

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
          onClick={handleLogin}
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

        <div className="space-y-3 mt-4">
          <p className="text-center text-gray-700 text-sm">
            <button
              onClick={() => navigate('/forgot-password')}
              className="font-medium hover:underline"
              style={{ color: '#673AB7' }}
            >
              Esqueceu sua senha?
            </button>
          </p>

          <p className="text-center text-gray-600 text-sm">
            <button
              onClick={() => navigate('/')}
              className="font-medium hover:underline"
              style={{ color: '#1A237E' }}
            >
              Voltar para a página inicial
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
