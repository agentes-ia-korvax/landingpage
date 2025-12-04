import { Mail, Lock, User } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [timezone, setTimezone] = useState('America/Sao_Paulo');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const handleRegister = () => {
    console.log('Register:', { firstName, lastName, email, password, confirmPassword, timezone, agreedToTerms });
  };

  const timezones = [
    { value: 'America/Sao_Paulo', label: 'Brasília (UTC-3)' },
    { value: 'America/New_York', label: 'Nova York (UTC-5/-4)' },
    { value: 'America/Chicago', label: 'Chicago (UTC-6/-5)' },
    { value: 'America/Denver', label: 'Denver (UTC-7/-6)' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (UTC-8/-7)' },
    { value: 'Europe/London', label: 'Londres (UTC+0/+1)' },
    { value: 'Europe/Paris', label: 'Paris (UTC+1/+2)' },
    { value: 'Europe/Moscow', label: 'Moscou (UTC+3)' },
    { value: 'Asia/Tokyo', label: 'Tóquio (UTC+9)' },
    { value: 'Asia/Shanghai', label: 'Xangai (UTC+8)' },
    { value: 'Asia/Hong_Kong', label: 'Hong Kong (UTC+8)' },
    { value: 'Asia/Kolkata', label: 'Índia (UTC+5:30)' },
    { value: 'Australia/Sydney', label: 'Sydney (UTC+10/+11)' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4">
      <div className="rounded-3xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto" style={{
        background: '#F8F8F8',
        boxShadow: '12px 12px 24px rgba(0, 0, 0, 0.1), -12px -12px 24px rgba(255, 255, 255, 0.9)',
      }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Criar Conta</h1>
        <p className="text-gray-600 mb-6">Junte-se a nós agora!</p>

        <div className="space-y-4 mb-6">
          <div className="relative">
            <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Nome"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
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
            <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Último nome"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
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

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <input
              type="password"
              placeholder="Confirmar senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none transition-all"
              style={{
                background: '#F8F8F8',
                borderRadius: '50px',
                boxShadow: 'inset 6px 6px 12px rgba(0, 0, 0, 0.1), inset -6px -6px 12px rgba(255, 255, 255, 0.9)',
                border: 'none',
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fuso horário</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-4 py-3 text-gray-900 focus:outline-none transition-all"
              style={{
                background: '#F8F8F8',
                borderRadius: '50px',
                boxShadow: 'inset 6px 6px 12px rgba(0, 0, 0, 0.1), inset -6px -6px 12px rgba(255, 255, 255, 0.9)',
                border: 'none',
              }}
            >
              {timezones.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-5 h-5 rounded mt-0.5 flex-shrink-0"
              style={{
                accentColor: '#673AB7',
              }}
            />
            <span className="ml-3 text-gray-700 text-sm">
              Eu concordo com os{' '}
              <button className="font-medium hover:underline" style={{ color: '#673AB7' }}>
                Termos de Serviço
              </button>
              {' '}e{' '}
              <button className="font-medium hover:underline" style={{ color: '#673AB7' }}>
                Política de Privacidade
              </button>
            </span>
          </label>
        </div>

        <button
          onClick={handleRegister}
          className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200 mb-4"
          style={{
            background: '#1A237E',
            borderRadius: '50px',
            boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
            border: 'none',
          }}>
          CRIAR CONTA
        </button>

        <button
          onClick={() => navigate('/login')}
          className="w-full text-white py-3 font-bold text-lg transform hover:scale-105 transition-all duration-200"
          style={{
            background: '#673AB7',
            borderRadius: '50px',
            boxShadow: '6px 6px 12px rgba(0, 0, 0, 0.15), -6px -6px 12px rgba(255, 255, 255, 0.7)',
            border: 'none',
          }}>
          VOLTAR PARA LOGIN
        </button>

        <div className="space-y-3 mt-4">
          <p className="text-center text-gray-700 text-sm">
            Já tem conta?{' '}
            <button
              onClick={() => navigate('/login')}
              className="font-medium hover:underline"
              style={{ color: '#673AB7' }}
            >
              Entrar aqui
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
