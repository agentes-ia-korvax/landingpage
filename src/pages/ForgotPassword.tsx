import { Mail } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleReset = () => {
    console.log('Reset password for:', email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4">
      <div className="rounded-3xl p-8 w-full max-w-md" style={{
        background: '#F8F8F8',
        boxShadow: '12px 12px 24px rgba(0, 0, 0, 0.1), -12px -12px 24px rgba(255, 255, 255, 0.9)',
      }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Recuperar Senha</h1>
        <p className="text-gray-600 mb-8">Digite seu email para receber instruções de recuperação.</p>

        <div className="relative mb-6">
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

        <button
          onClick={handleReset}
          className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200 mb-4"
          style={{
            background: '#673AB7',
            borderRadius: '50px',
            boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
            border: 'none',
          }}>
          ENVIAR LINK DE RECUPERAÇÃO
        </button>

        <button
          onClick={() => navigate('/login')}
          className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200 mb-4"
          style={{
            background: '#1A237E',
            borderRadius: '50px',
            boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
            border: 'none',
          }}>
          VOLTAR PARA LOGIN
        </button>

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
  );
}
