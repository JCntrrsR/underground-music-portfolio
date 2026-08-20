import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Music } from 'lucide-react';

interface NavigationProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onAuthClick?: (mode: 'login' | 'register') => void;
  onChatClick?: () => void;
  onMarketplaceClick?: () => void;
  user?: any;
  onPageChange?: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  darkMode, 
  toggleDarkMode, 
  onAuthClick, 
  onChatClick, 
  onMarketplaceClick, 
  user,
  onPageChange 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Artistas', href: '#artistas', page: 'artist' },
    { name: 'Colaboraciones', href: '#colaboraciones', page: 'collaboration' },
    { name: 'Eventos', href: '#eventos', page: 'events' },
    { name: 'Membresías', href: '#membresias', page: 'membership' },
    { name: 'Descubrir', href: '#descubrir', page: 'recommendations' },
    { name: 'Logros', href: '#logros', page: 'gamification' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-carbon/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Music className="w-8 h-8 text-oxblood" />
            <span className="font-serif font-bold text-xl text-white">
              Ritmos de la Calle
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  if (item.page) {
                    onPageChange?.(item.page);
                  } else {
                    onPageChange?.('home');
                  }
                }}
                className="text-dirty-white hover:text-oxblood transition-colors duration-300 font-sans font-medium tracking-wide uppercase text-sm"
              >
                {item.name}
              </button>
            ))}
            
            {user && (
              <div className="flex items-center space-x-4">
                <button
                  onClick={onChatClick}
                  className="p-2 rounded-lg bg-asphalt hover:bg-street-gray transition-colors duration-300"
                  aria-label="Chat"
                >
                  <MessageCircle className="w-5 h-5 text-dirty-white" />
                </button>
                <button
                  onClick={onMarketplaceClick}
                  className="p-2 rounded-lg bg-asphalt hover:bg-street-gray transition-colors duration-300"
                  aria-label="Marketplace"
                >
                  <ShoppingCart className="w-5 h-5 text-dirty-white" />
                </button>
              </div>
            )}
            
            {!user && (
              <button
                onClick={() => onAuthClick?.('login')}
                className="bg-oxblood hover:bg-grunge-red text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
              >
                Iniciar Sesión
              </button>
            )}
            
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-asphalt hover:bg-street-gray transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-dirty-white" />
              ) : (
                <Moon className="w-5 h-5 text-dirty-white" />
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-asphalt hover:bg-street-gray transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-dirty-white" />
              ) : (
                <Moon className="w-5 h-5 text-dirty-white" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-asphalt hover:bg-street-gray transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-dirty-white" />
              ) : (
                <Menu className="w-6 h-6 text-dirty-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 space-y-4 bg-carbon/95 backdrop-blur-md">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  if (item.page) {
                    onPageChange?.(item.page);
                  } else {
                    onPageChange?.('home');
                  }
                  setIsOpen(false);
                }}
                className="block text-dirty-white hover:text-oxblood transition-colors duration-300 font-sans font-medium tracking-wide uppercase text-sm"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;