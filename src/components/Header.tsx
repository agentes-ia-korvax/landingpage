import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-200 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">ZN</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">DIGITAL</span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => navigate('/login')}
              className="text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200"
            >
              Fazer Login
            </button>
            <a href="#servicos" className="text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200">
              Serviços
            </a>
            <a href="#api" className="text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200">
              API
            </a>
            <button
              onClick={() => navigate('/register')}
              className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Cadastro
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              <button
                onClick={() => {
                  navigate('/login');
                  setIsOpen(false);
                }}
                className="block w-full text-left text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200 py-2"
              >
                Fazer Login
              </button>
              <a
                href="#servicos"
                className="block text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200 py-2"
              >
                Serviços
              </a>
              <a
                href="#api"
                className="block text-gray-700 font-medium hover:text-purple-600 transition-colors duration-200 py-2"
              >
                API
              </a>
              <button
                onClick={() => {
                  navigate('/register');
                  setIsOpen(false);
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-200"
              >
                Cadastro
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
