import React, { useState } from 'react';
import { Check, Star, Crown, Zap, Users, Music, Download, Upload, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { MembershipTier } from '../../types';
import { trackEvent } from '../../utils/analytics';

const MembershipTiers: React.FC = () => {
  const [selectedInterval, setSelectedInterval] = useState<'monthly' | 'yearly'>('monthly');
  const [isLoading, setIsLoading] = useState(false);

  const tiers: MembershipTier[] = [
    {
      id: 'fan',
      name: 'Fan',
      price: 0,
      currency: 'CLP',
      interval: 'monthly',
      features: [
        'Acceso a música básica',
        'Comentarios en tracks',
        'Newsletter semanal',
        'Acceso a eventos públicos'
      ],
      limits: {
        downloads: 5,
        uploads: 0,
        collaborations: 0,
        storage: 0
      },
      benefits: [
        'Descubre nueva música',
        'Conecta con la comunidad',
        'Recibe actualizaciones'
      ],
      isPopular: false,
      order: 1
    },
    {
      id: 'supporter',
      name: 'Supporter',
      price: selectedInterval === 'monthly' ? 5000 : 50000,
      currency: 'CLP',
      interval: selectedInterval,
      features: [
        'Todo lo de Fan',
        'Contenido exclusivo',
        'Acceso anticipado a lanzamientos',
        'Descuentos en eventos',
        'Badge de Supporter'
      ],
      limits: {
        downloads: 25,
        uploads: 0,
        collaborations: 0,
        storage: 0
      },
      benefits: [
        'Contenido behind-the-scenes',
        'Acceso VIP a eventos',
        'Descuentos especiales'
      ],
      isPopular: false,
      order: 2
    },
    {
      id: 'collaborator',
      name: 'Collaborator',
      price: selectedInterval === 'monthly' ? 15000 : 150000,
      currency: 'CLP',
      interval: selectedInterval,
      features: [
        'Todo lo de Supporter',
        'Acceso a beats y stems',
        'Chat directo con artistas',
        'Participación en colaboraciones',
        'Feedback personalizado',
        'Acceso a workshops'
      ],
      limits: {
        downloads: 100,
        uploads: 10,
        collaborations: 5,
        storage: 500
      },
      benefits: [
        'Colabora con artistas',
        'Acceso a material exclusivo',
        'Feedback profesional'
      ],
      isPopular: true,
      order: 3
    },
    {
      id: 'producer',
      name: 'Producer',
      price: selectedInterval === 'monthly' ? 30000 : 300000,
      currency: 'CLP',
      interval: selectedInterval,
      features: [
        'Todo lo de Collaborator',
        'Herramientas de producción avanzadas',
        'Distribución en plataformas',
        'Analytics detallados',
        'Promoción en redes oficiales',
        'Sesiones de mastering incluidas'
      ],
      limits: {
        downloads: 500,
        uploads: 50,
        collaborations: 20,
        storage: 2000
      },
      benefits: [
        'Herramientas profesionales',
        'Distribución musical',
        'Promoción oficial'
      ],
      isPopular: false,
      order: 4
    },
    {
      id: 'label_partner',
      name: 'Label Partner',
      price: selectedInterval === 'monthly' ? 100000 : 1000000,
      currency: 'CLP',
      interval: selectedInterval,
      features: [
        'Todo lo de Producer',
        'Gestión completa de artistas',
        'Distribución global',
        'Marketing y promoción',
        'Soporte A&R dedicado',
        'Revenue sharing',
        'Eventos exclusivos'
      ],
      limits: {
        downloads: -1, // Unlimited
        uploads: -1,
        collaborations: -1,
        storage: -1
      },
      benefits: [
        'Gestión profesional',
        'Alcance global',
        'Soporte dedicado'
      ],
      isPopular: false,
      order: 5
    }
  ];

  const handleSubscribe = (tierId: string) => {
    setIsLoading(true);
    trackEvent('membership_subscribe_intent', { tierId, interval: selectedInterval });
    
    // Simulate subscription process
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to payment or show success
    }, 2000);
  };

  const getTierIcon = (tierName: string) => {
    switch (tierName.toLowerCase()) {
      case 'fan': return <Users className="w-8 h-8" />;
      case 'supporter': return <Star className="w-8 h-8" />;
      case 'collaborator': return <MessageCircle className="w-8 h-8" />;
      case 'producer': return <Music className="w-8 h-8" />;
      case 'label partner': return <Crown className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  const getTierColor = (tierName: string) => {
    switch (tierName.toLowerCase()) {
      case 'fan': return 'text-gray-400';
      case 'supporter': return 'text-blue-400';
      case 'collaborator': return 'text-oxblood';
      case 'producer': return 'text-purple-400';
      case 'label partner': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const formatLimit = (value: number) => {
    if (value === -1) return 'Ilimitado';
    if (value === 0) return 'No incluido';
    return value.toString();
  };

  const yearlyDiscount = Math.round((1 - (50000 / (5000 * 12))) * 100);

  return (
    <div className="min-h-screen bg-carbon py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-white mb-4">
            Membresías
          </h1>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Elige el plan perfecto para tu nivel y objetivos musicales
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-asphalt rounded-lg p-1 flex items-center">
            <button
              onClick={() => setSelectedInterval('monthly')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                selectedInterval === 'monthly'
                  ? 'bg-oxblood text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setSelectedInterval('yearly')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-300 relative ${
                selectedInterval === 'yearly'
                  ? 'bg-oxblood text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Anual
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                -{yearlyDiscount}%
              </span>
            </button>
          </div>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-asphalt rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
                tier.isPopular ? 'ring-2 ring-oxblood scale-105' : ''
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-0 right-0 bg-oxblood text-white text-center py-2 text-sm font-medium">
                  Más Popular
                </div>
              )}

              <div className={`p-6 ${tier.isPopular ? 'pt-12' : ''}`}>
                {/* Tier Header */}
                <div className="text-center mb-6">
                  <div className={`${getTierColor(tier.name)} mb-4 flex justify-center`}>
                    {getTierIcon(tier.name)}
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-white mb-2">
                    {tier.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">
                      ${tier.price.toLocaleString()}
                    </span>
                    <span className="text-gray-400 text-sm">
                      /{tier.interval === 'monthly' ? 'mes' : 'año'}
                    </span>
                  </div>
                  {selectedInterval === 'yearly' && tier.price > 0 && (
                    <div className="text-green-400 text-sm">
                      Ahorra ${((tier.price * 12 * 0.17) - tier.price).toLocaleString()} al año
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Limits */}
                <div className="bg-carbon rounded-lg p-4 mb-6">
                  <h4 className="text-white font-medium text-sm mb-3">Límites incluidos:</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Descargas/mes:</span>
                      <span className="text-white">{formatLimit(tier.limits.downloads)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Subidas/mes:</span>
                      <span className="text-white">{formatLimit(tier.limits.uploads)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Colaboraciones:</span>
                      <span className="text-white">{formatLimit(tier.limits.collaborations)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Almacenamiento:</span>
                      <span className="text-white">
                        {tier.limits.storage === -1 ? 'Ilimitado' : 
                         tier.limits.storage === 0 ? 'No incluido' : 
                         `${tier.limits.storage}MB`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="text-white font-medium text-sm mb-3">Beneficios clave:</h4>
                  <div className="space-y-1">
                    {tier.benefits.map((benefit, idx) => (
                      <div key={idx} className="text-gray-400 text-xs">
                        • {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleSubscribe(tier.id)}
                  disabled={isLoading}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    tier.price === 0
                      ? 'bg-gray-600 text-white hover:bg-gray-700'
                      : tier.isPopular
                      ? 'bg-oxblood text-white hover:bg-grunge-red'
                      : 'border border-oxblood text-oxblood hover:bg-oxblood hover:text-white'
                  }`}
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                  ) : (
                    tier.price === 0 ? 'Comenzar Gratis' : 'Suscribirse'
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="font-serif font-bold text-3xl text-white text-center mb-12">
            Preguntas Frecuentes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-asphalt rounded-xl p-6">
              <h3 className="font-bold text-white mb-3">¿Puedo cambiar de plan en cualquier momento?</h3>
              <p className="text-gray-300 text-sm">
                Sí, puedes actualizar o degradar tu plan en cualquier momento. Los cambios se aplicarán en tu próximo ciclo de facturación.
              </p>
            </div>
            
            <div className="bg-asphalt rounded-xl p-6">
              <h3 className="font-bold text-white mb-3">¿Hay descuentos para estudiantes?</h3>
              <p className="text-gray-300 text-sm">
                Ofrecemos descuentos especiales del 30% para estudiantes verificados. Contáctanos para más información.
              </p>
            </div>
            
            <div className="bg-asphalt rounded-xl p-6">
              <h3 className="font-bold text-white mb-3">¿Qué incluye el soporte A&R?</h3>
              <p className="text-gray-300 text-sm">
                Nuestro equipo A&R te ayuda con desarrollo artístico, conexiones de la industria y estrategias de carrera personalizadas.
              </p>
            </div>
            
            <div className="bg-asphalt rounded-xl p-6">
              <h3 className="font-bold text-white mb-3">¿Puedo cancelar mi suscripción?</h3>
              <p className="text-gray-300 text-sm">
                Puedes cancelar en cualquier momento. Mantendrás acceso a tu plan hasta el final del período pagado.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-oxblood to-grunge-red rounded-2xl p-8">
            <h3 className="font-serif font-bold text-2xl text-white mb-4">
              ¿Necesitas un plan personalizado?
            </h3>
            <p className="text-gray-200 mb-6">
              Para labels, estudios o necesidades especiales, contáctanos para crear un plan a medida.
            </p>
            <button className="bg-white text-oxblood px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Contactar Ventas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipTiers;