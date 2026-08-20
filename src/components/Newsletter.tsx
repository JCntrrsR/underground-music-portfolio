import React, { useState } from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface NewsletterProps {
  variant?: 'inline' | 'modal' | 'footer';
}

const Newsletter: React.FC<NewsletterProps> = ({ variant = 'inline' }) => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Por favor ingresa un email válido');
      return;
    }

    setIsSubscribing(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubscribing(false);
    setIsSubscribed(true);
    toast.success('¡Te has suscrito exitosamente!');

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'modal':
        return 'bg-carbon p-8 rounded-2xl max-w-md mx-auto';
      case 'footer':
        return 'bg-asphalt p-6 rounded-xl';
      default:
        return 'bg-gradient-to-r from-oxblood to-grunge-red p-8 rounded-2xl';
    }
  };

  return (
    <div className={getVariantStyles()}>
      {isSubscribed ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-serif font-bold text-2xl text-white mb-2">
            ¡Bienvenido a la Familia!
          </h3>
          <p className="text-gray-300">
            Recibirás nuestros lanzamientos exclusivos y noticias del underground chileno.
          </p>
        </motion.div>
      ) : (
        <>
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-white mb-2">
              Únete al Underground
            </h3>
            <p className="text-gray-300">
              Recibe lanzamientos exclusivos, fechas de eventos y contenido behind-the-scenes directo en tu inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:border-white focus:outline-none transition-colors duration-300"
                disabled={isSubscribing}
              />
              {email && !email.includes('@') && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <AlertCircle className="w-5 h-5 text-yellow-500" />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubscribing || !email}
              className="w-full bg-white hover:bg-gray-100 disabled:bg-gray-600 text-carbon font-sans font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              {isSubscribing ? (
                <div className="w-6 h-6 border-2 border-carbon border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Mail className="w-5 h-5" />
                  <span>Suscribirse Gratis</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">
              No spam, solo música auténtica. Puedes cancelar cuando quieras.
            </p>
          </div>

          {/* Benefits */}
          <div className="mt-6 space-y-2">
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Lanzamientos exclusivos antes que nadie</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Invitaciones a eventos privados</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Contenido behind-the-scenes</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Newsletter;