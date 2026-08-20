import React from 'react';
import { Play, Users, ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video Simulation */}
      <div className="absolute inset-0 bg-gradient-to-br from-carbon via-asphalt to-oxblood">
        <div className="absolute inset-0 bg-grunge-texture opacity-20"></div>
        <div className="absolute inset-0 bg-hero-pattern"></div>
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-oxblood rounded-full opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-8">
          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="font-serif font-bold text-5xl sm:text-6xl lg:text-8xl text-white leading-tight">
              <span className="block">Ritmos de la</span>
              <span className="block text-oxblood animate-pulse-slow">Calle</span>
            </h1>
            <div className="w-32 h-1 bg-oxblood mx-auto"></div>
          </div>

          {/* Subtitle */}
          <p className="font-sans text-xl sm:text-2xl lg:text-3xl text-dirty-white font-light tracking-wide">
            <span className="block">Música Underground Chilena</span>
            <span className="block text-lg sm:text-xl lg:text-2xl mt-2 text-gray-300">
              Beatmakers, MCs y productores — Conecta, escucha, colabora
            </span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <button className="group bg-oxblood hover:bg-grunge-red text-white px-8 py-4 rounded-lg font-sans font-semibold text-lg tracking-wide uppercase transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
              <div className="flex items-center space-x-3">
                <Play className="w-6 h-6 group-hover:animate-pulse" />
                <span>Escucha el último single</span>
              </div>
            </button>
            
            <button className="group border-2 border-dirty-white hover:border-oxblood text-dirty-white hover:text-oxblood px-8 py-4 rounded-lg font-sans font-semibold text-lg tracking-wide uppercase transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 group-hover:animate-bounce" />
                <span>Únete a la comunidad</span>
              </div>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-md mx-auto">
            <div className="text-center">
              <div className="font-serif font-bold text-3xl text-oxblood">15+</div>
              <div className="font-sans text-sm text-gray-300 uppercase tracking-wide">Lanzamientos</div>
            </div>
            <div className="text-center">
              <div className="font-serif font-bold text-3xl text-oxblood">8</div>
              <div className="font-sans text-sm text-gray-300 uppercase tracking-wide">Artistas</div>
            </div>
            <div className="text-center">
              <div className="font-serif font-bold text-3xl text-oxblood">2K+</div>
              <div className="font-sans text-sm text-gray-300 uppercase tracking-wide">Seguidores</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-8 h-8 text-dirty-white opacity-70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;