import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Trophy, Mic, Headphones, Star, Clock, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LiveEvent } from '../../types';
import { trackEvent } from '../../utils/analytics';

interface ExtendedEvent extends LiveEvent {
  category: 'battle' | 'workshop' | 'listening' | 'networking' | 'mentorship' | 'challenge';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  maxParticipants?: number;
  currentParticipants?: number;
  prizes?: string[];
  mentor?: string;
  requirements?: string[];
}

const CommunityEvents: React.FC = () => {
  const [events, setEvents] = useState<ExtendedEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<ExtendedEvent[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'upcoming' | 'this_week' | 'this_month'>('upcoming');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCommunityEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, selectedCategory, selectedTimeframe]);

  const loadCommunityEvents = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockEvents: ExtendedEvent[] = [
        {
          id: '1',
          title: 'Freestyle Battle Championship',
          description: 'Batalla de freestyle con bracket eliminatorio. Premios en efectivo y oportunidades de grabación.',
          type: 'freestyle',
          category: 'battle',
          date: '2024-02-20',
          time: '20:00',
          venue: 'Club Underground',
          address: 'Providencia 1234, Santiago',
          price: 5000,
          capacity: 100,
          attending: 67,
          maxParticipants: 16,
          currentParticipants: 12,
          image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: ['MC Raíz', 'Flow Master'],
          tags: ['freestyle', 'battle', 'hip-hop'],
          status: 'upcoming',
          createdBy: 'admin',
          createdAt: '2024-01-15',
          difficulty: 'intermediate',
          prizes: ['$100.000 primer lugar', '$50.000 segundo lugar', 'Sesión de grabación gratis'],
          requirements: ['Experiencia en freestyle', 'Registro previo obligatorio']
        },
        {
          id: '2',
          title: 'Workshop: Producción de Beats con Ableton',
          description: 'Aprende técnicas avanzadas de producción musical con Ableton Live. Desde lo básico hasta técnicas profesionales.',
          type: 'workshop',
          category: 'workshop',
          date: '2024-02-25',
          time: '15:00',
          venue: 'Estudio RDC',
          address: 'Ñuñoa 567, Santiago',
          price: 25000,
          capacity: 20,
          attending: 18,
          image: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: ['Productor Kike'],
          tags: ['workshop', 'production', 'ableton'],
          status: 'upcoming',
          createdBy: 'producer-kike',
          createdAt: '2024-01-10',
          difficulty: 'beginner',
          mentor: 'Productor Kike',
          requirements: ['Laptop con Ableton Live', 'Audífonos', 'Conocimientos básicos de música']
        },
        {
          id: '3',
          title: 'Listening Party: Nuevo EP "Calles de Santiago"',
          description: 'Escucha en primicia el nuevo EP de MC Raíz. Sesión íntima con el artista y feedback de la comunidad.',
          type: 'collaboration',
          category: 'listening',
          date: '2024-03-01',
          time: '19:00',
          venue: 'Sala Íntima',
          address: 'Bellavista 890, Santiago',
          price: 'free',
          capacity: 50,
          attending: 32,
          image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: ['MC Raíz'],
          tags: ['listening', 'ep', 'community'],
          status: 'upcoming',
          createdBy: 'mc-raiz',
          createdAt: '2024-01-12'
        },
        {
          id: '4',
          title: 'Networking Session: Conecta con la Escena',
          description: 'Sesión de networking para artistas, productores y profesionales de la industria musical chilena.',
          type: 'collaboration',
          category: 'networking',
          date: '2024-03-05',
          time: '18:00',
          venue: 'Co-working Musical',
          address: 'Las Condes 456, Santiago',
          price: 'free',
          capacity: 80,
          attending: 45,
          image: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: [],
          tags: ['networking', 'industry', 'connections'],
          status: 'upcoming',
          createdBy: 'admin',
          createdAt: '2024-01-08'
        },
        {
          id: '5',
          title: 'Mentoría 1-a-1: Desarrollo Artístico',
          description: 'Sesiones personalizadas de mentoría con artistas establecidos para desarrollar tu carrera musical.',
          type: 'workshop',
          category: 'mentorship',
          date: '2024-03-10',
          time: '14:00',
          venue: 'Online/Presencial',
          address: 'Modalidad híbrida',
          price: 15000,
          capacity: 10,
          attending: 7,
          image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: ['La Voz del Pueblo'],
          tags: ['mentorship', 'career', 'development'],
          status: 'upcoming',
          createdBy: 'la-voz-pueblo',
          createdAt: '2024-01-05',
          mentor: 'La Voz del Pueblo',
          requirements: ['Portfolio musical', 'Objetivos claros', 'Compromiso de seguimiento']
        },
        {
          id: '6',
          title: 'Challenge Mensual: "Sonidos de Invierno"',
          description: 'Desafío creativo mensual: crear un track que capture la esencia del invierno santiaguino.',
          type: 'collaboration',
          category: 'challenge',
          date: '2024-03-31',
          time: '23:59',
          venue: 'Online',
          address: 'Plataforma digital',
          price: 'free',
          capacity: 1000,
          attending: 234,
          maxParticipants: 1000,
          currentParticipants: 89,
          image: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=600',
          artists: [],
          tags: ['challenge', 'creative', 'winter'],
          status: 'upcoming',
          createdBy: 'admin',
          createdAt: '2024-02-01',
          prizes: ['Feature en playlist oficial', 'Sesión de mastering gratis', 'Promoción en redes'],
          requirements: ['Track original', 'Máximo 4 minutos', 'Temática de invierno']
        }
      ];
      
      setEvents(mockEvents);
      setIsLoading(false);
    }, 1000);
  };

  const filterEvents = () => {
    let filtered = events;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }

    // Filter by timeframe
    const now = new Date();
    const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const oneMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    if (selectedTimeframe === 'this_week') {
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate >= now && eventDate <= oneWeek;
      });
    } else if (selectedTimeframe === 'this_month') {
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate >= now && eventDate <= oneMonth;
      });
    } else {
      filtered = filtered.filter(event => new Date(event.date) >= now);
    }

    setFilteredEvents(filtered);
  };

  const handleJoinEvent = (eventId: string) => {
    trackEvent('community_event_join', { eventId });
    // Handle event joining logic
  };

  const getCategoryIcon = (category: ExtendedEvent['category']) => {
    switch (category) {
      case 'battle': return <Trophy className="w-5 h-5" />;
      case 'workshop': return <Headphones className="w-5 h-5" />;
      case 'listening': return <Mic className="w-5 h-5" />;
      case 'networking': return <Users className="w-5 h-5" />;
      case 'mentorship': return <Star className="w-5 h-5" />;
      case 'challenge': return <Trophy className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: ExtendedEvent['category']) => {
    switch (category) {
      case 'battle': return 'bg-red-600';
      case 'workshop': return 'bg-blue-600';
      case 'listening': return 'bg-purple-600';
      case 'networking': return 'bg-green-600';
      case 'mentorship': return 'bg-yellow-600';
      case 'challenge': return 'bg-pink-600';
      default: return 'bg-gray-600';
    }
  };

  const getCategoryLabel = (category: ExtendedEvent['category']) => {
    switch (category) {
      case 'battle': return 'Battle';
      case 'workshop': return 'Workshop';
      case 'listening': return 'Listening Party';
      case 'networking': return 'Networking';
      case 'mentorship': return 'Mentoría';
      case 'challenge': return 'Challenge';
      default: return 'Evento';
    }
  };

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400';
      case 'intermediate': return 'text-yellow-400';
      case 'advanced': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const categories = [
    { key: 'all', label: 'Todos' },
    { key: 'battle', label: 'Battles' },
    { key: 'workshop', label: 'Workshops' },
    { key: 'listening', label: 'Listening Parties' },
    { key: 'networking', label: 'Networking' },
    { key: 'mentorship', label: 'Mentorías' },
    { key: 'challenge', label: 'Challenges' }
  ];

  return (
    <div className="min-h-screen bg-carbon py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-white mb-4">
            Eventos Comunitarios
          </h1>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Participa en battles, workshops, listening parties y más eventos que fortalecen nuestra comunidad
          </p>
        </div>

        {/* Filters */}
        <div className="bg-asphalt rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-3">Tipo de Evento</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCategory(key)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === key
                        ? 'bg-oxblood text-white'
                        : 'bg-carbon text-gray-400 hover:text-white hover:bg-street-gray'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeframe Filter */}
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-3">Período</label>
              <div className="flex space-x-2">
                {[
                  { key: 'upcoming', label: 'Próximos' },
                  { key: 'this_week', label: 'Esta Semana' },
                  { key: 'this_month', label: 'Este Mes' }
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTimeframe(key as any)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedTimeframe === key
                        ? 'bg-oxblood text-white'
                        : 'bg-carbon text-gray-400 hover:text-white hover:bg-street-gray'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-asphalt rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <span className={`${getCategoryColor(event.category)} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1`}>
                        {getCategoryIcon(event.category)}
                        <span>{getCategoryLabel(event.category)}</span>
                      </span>
                      {event.difficulty && (
                        <span className={`bg-black/70 backdrop-blur-sm ${getDifficultyColor(event.difficulty)} px-3 py-1 rounded-full text-sm font-medium`}>
                          {event.difficulty === 'beginner' ? 'Principiante' :
                           event.difficulty === 'intermediate' ? 'Intermedio' : 'Avanzado'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif font-bold text-xl text-white mb-2 group-hover:text-oxblood transition-colors duration-300">
                      {event.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <Calendar className="w-4 h-4 text-oxblood" />
                        <span>{new Date(event.date).toLocaleDateString('es-CL')} • {event.time}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <MapPin className="w-4 h-4 text-oxblood" />
                        <span>{event.venue}</span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <Users className="w-4 h-4 text-oxblood" />
                        <span>{event.attending}/{event.capacity} asistentes</span>
                      </div>

                      {event.maxParticipants && (
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Trophy className="w-4 h-4 text-oxblood" />
                          <span>{event.currentParticipants}/{event.maxParticipants} participantes</span>
                        </div>
                      )}

                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <DollarSign className="w-4 h-4 text-oxblood" />
                        <span className="font-bold text-oxblood">
                          {event.price === 'free' ? 'Gratis' : `$${event.price.toLocaleString()}`}
                        </span>
                      </div>
                    </div>

                    {/* Mentor */}
                    {event.mentor && (
                      <div className="mb-4">
                        <span className="bg-carbon text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                          Mentor: {event.mentor}
                        </span>
                      </div>
                    )}

                    {/* Prizes */}
                    {event.prizes && event.prizes.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-white font-medium text-sm mb-2">Premios:</h4>
                        <div className="space-y-1">
                          {event.prizes.slice(0, 2).map((prize, idx) => (
                            <div key={idx} className="text-gray-300 text-xs flex items-center space-x-1">
                              <span className="text-yellow-500">🏆</span>
                              <span>{prize}</span>
                            </div>
                          ))}
                          {event.prizes.length > 2 && (
                            <div className="text-gray-400 text-xs">
                              +{event.prizes.length - 2} premios más
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Asistencia</span>
                        <span>{Math.round((event.attending / event.capacity) * 100)}%</span>
                      </div>
                      <div className="w-full bg-carbon rounded-full h-2">
                        <div
                          className="bg-oxblood h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(event.attending / event.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => handleJoinEvent(event.id)}
                      className="w-full bg-oxblood hover:bg-grunge-red text-white py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
                    >
                      <Users className="w-5 h-5" />
                      <span>
                        {event.category === 'battle' || event.category === 'challenge' ? 'Participar' : 'Asistir'}
                      </span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredEvents.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="font-serif font-bold text-2xl text-white mb-2">
              No hay eventos disponibles
            </h3>
            <p className="text-gray-400">
              Intenta cambiar los filtros o vuelve más tarde para ver nuevos eventos
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityEvents;