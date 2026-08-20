import React from 'react';
import { Music, Heart, Instagram, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-carbon border-t border-asphalt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Music className="w-8 h-8 text-oxblood" />
              <span className="font-serif font-bold text-2xl text-white">
                Ritmos de la Calle
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Colectivo de música underground chilena. Creando beats auténticos y conectando 
              con la escena urbana desde Santiago para el mundo.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-oxblood transition-colors duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-oxblood transition-colors duration-300">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-oxblood transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg text-white mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#proyectos" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#colectivo" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Colectivo
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Music Platforms */}
          <div>
            <h3 className="font-serif font-bold text-lg text-white mb-4">
              Escúchanos
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Spotify
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  SoundCloud
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  Bandcamp
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-oxblood transition-colors duration-300">
                  YouTube Music
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-asphalt mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 Ritmos de la Calle. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-sm flex items-center">
            Hecho con <Heart className="w-4 h-4 mx-1 text-oxblood" /> en Santiago, Chile
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;