import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Users, Music, Calendar, MapPin, Star, Play, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Recommendation, Track, User, LiveEvent, Collaboration } from '../../types';
import authService from '../../services/auth';
import { trackEvent } from '../../utils/analytics';

interface RecommendationSection {
  type: 'artists' | 'tracks' | 'collaborations' | 'events';
  title: string;
  items: any[];
  icon: React.ReactNode;
}

const RecommendationEngine: React.FC = () => {
  const [recommendations, setRecommendations] = useState<RecommendationSection[]>([]);
  const [activeTab, setActiveTab] = useState<'for_you' | 'trending' | 'nearby'>('for_you');
  const [isLoading, setIsLoading] = useState(true);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadRecommendations();
  }, [activeTab]);

  const loadRecommendations = async () => {
    setIsLoading(true);
    
    // Simulate AI-powered recommendations
    setTimeout(() => {
      const mockRecommendations: RecommendationSection[] = [
        {
          type: 'artists',
          title: 'Artistas que te pueden gustar',
          icon: <Users className="w-5 h-5" />,
          items: [
            {
              id: '1',
              stageName: 'MC Flow',
              avatar: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=200',
              genres: ['Rap', 'Hip-Hop'],
              followers: 1200,
              similarity: 85,
              reason: 'Estilo similar a MC Raíz'
            },
            {
              id: '2',
              stageName: 'Beats Underground',
              avatar: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=200',
              genres: ['Electronic', 'Trap'],
              followers: 890,
              similarity: 78,
              reason: 'Te gusta la música electrónica'
            },
            {
              id: '3',
              stageName: 'Lírica Urbana',
              avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
              genres: ['Rap', 'Conscious'],
              followers: 2100,
              similarity: 92,
              reason: 'Rap consciente como tus favoritos'
            }
          ]
        },
        {
          type: 'tracks',
          title: 'Música recomendada para ti',
          icon: <Music className="w-5 h-5" />,
          items: [
            {
              id: '1',
              title: 'Noches de Santiago',
              artist: 'MC Flow',
              cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=200',
              genre: ['Rap'],
              plays: 15000,
              likes: 890,
              similarity: 88,
              reason: 'Basado en tu historial de escucha'
            },
            {
              id: '2',
              title: 'Beats Nocturnos',
              artist: 'Night Producer',
              cover: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=200',
              genre: ['Electronic'],
              plays: 8500,
              likes: 456,
              similarity: 75,
              reason: 'Te gusta la música nocturna'
            }
          ]
        },
        {
          type: 'collaborations',
          title: 'Colaboraciones perfectas para ti',
          icon: <Users className="w-5 h-5" />,
          items: [
            {
              id: '1',
              title: 'Buscando vocalista para track R&B',
              initiator: 'Productor Soul',
              genres: ['R&B', 'Soul'],
              budget: { min: 80000, max: 150000 },
              deadline: '2024-03-15',
              match: 94,
              reason: 'Tu estilo vocal encaja perfectamente'
            },
            {
              id: '2',
              title: 'Colaboración para álbum conceptual',
              initiator: 'Colectivo Urbano',
              genres: ['Hip-Hop', 'Experimental'],
              budget: { min: 200000, max: 400000 },
              deadline: '2024-04-30',
              match: 87,
              reason: 'Experiencia en proyectos similares'
            }
          ]
        },
        {
          type: 'events',
          title: 'Eventos cerca de ti',
          icon: <Calendar className="w-5 h-5" />,
          items: [
            {
              id: '1',
              title: 'Freestyle Battle Providencia',
              date: '2024-02-25',
              venue: 'Club Underground',
              distance: '2.5 km',
              attending: 45,
              price: 'free',
              match: 91,
              reason: 'Te gustan las batallas de freestyle'
            },
            {
              id: '2',
              title: 'Workshop de Producción',
              date: '2024-03-02',
              venue: 'Estudio Central',
              distance: '1.8 km',
              attending: 18,
              price: 25000,
              match: 83,
              reason: 'Interés en producción musical'
            }
          ]
        }
      ];

      setRecommendations(mockRecommendations);
      setIsLoading(false);
    }, 1000);
  };

  const handleItemInteraction = (type: string, itemId: string, action: 'like' | 'dislike' | 'not_interested') => {
    trackEvent('recommendation_feedback', { type, itemId, action });
    
    // Update recommendation algorithm based on feedback
    // This would typically send feedback to the backend
  };

  const handleFollowArtist = (artistId: string) => {
    trackEvent('artist_follow_from_recommendation', { artistId });
    // Handle follow logic
  };

  const handlePlayTrack = (trackId: string) => {
    trackEvent('track_play_from_recommendation', { trackId });
    // Handle play logic
  };

  const handleJoinCollaboration = (collabId: string) => {
    trackEvent('collaboration_join_from_recommendation', { collabId });
    // Handle collaboration join
  };

  const handleJoinEvent = (eventId: string) => {
    trackEvent('event_join_from_recommendation', { eventId });
    // Handle event join
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-400';
    if (match >= 80) return 'text-yellow-400';
    if (match >= 70) return 'text-orange-400';
    return 'text-red-400';
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-carbon flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-16 h-16 text-oxblood mx-auto mb-4" />
          <h2 className="font-serif font-bold text-2xl text-white mb-4">
            Descubre Recomendaciones Personalizadas
          </h2>
          <p className="text-gray-400 mb-6">
            Inicia sesión para recibir recomendaciones basadas en tus gustos musicales
          </p>
          <button className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
            Iniciar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-carbon py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Sparkles className="w-8 h-8 text-oxblood" />
            <h1 className="font-serif font-bold text-4xl sm:text-5xl text-white">
              Recomendaciones
            </h1>
          </div>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre música, artistas y oportunidades perfectas para ti, powered by AI
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-asphalt rounded-lg p-1 flex space-x-1">
            {[
              { key: 'for_you', label: 'Para Ti', icon: <Sparkles className="w-4 h-4" /> },
              { key: 'trending', label: 'Trending', icon: <TrendingUp className="w-4 h-4" /> },
              { key: 'nearby', label: 'Cerca de Ti', icon: <MapPin className="w-4 h-4" /> }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                  activeTab === key
                    ? 'bg-oxblood text-white'
                    : 'text-gray-400 hover:text-white hover:bg-street-gray'
                }`}
              >
                {icon}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recommendations Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
          </div>
        ) : (
          <div className="space-y-12">
            {recommendations.map((section, sectionIndex) => (
              <motion.div
                key={section.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="text-oxblood">{section.icon}</div>
                  <h2 className="font-serif font-bold text-2xl text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-asphalt rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group"
                    >
                      {/* Artists */}
                      {section.type === 'artists' && (
                        <>
                          <div className="flex items-center space-x-4 mb-4">
                            <img
                              src={item.avatar}
                              alt={item.stageName}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-bold text-white group-hover:text-oxblood transition-colors duration-300">
                                {item.stageName}
                              </h3>
                              <p className="text-gray-400 text-sm">{item.genres.join(', ')}</p>
                              <p className="text-gray-500 text-xs">{item.followers.toLocaleString()} seguidores</p>
                            </div>
                            <div className={`${getMatchColor(item.similarity)} font-bold text-lg`}>
                              {item.similarity}%
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-4">{item.reason}</p>
                          <div className="flex space-x-3">
                            <button
                              onClick={() => handleFollowArtist(item.id)}
                              className="flex-1 bg-oxblood hover:bg-grunge-red text-white py-2 rounded-lg font-medium transition-colors duration-300"
                            >
                              Seguir
                            </button>
                            <button
                              onClick={() => handleItemInteraction('artist', item.id, 'not_interested')}
                              className="border border-gray-500 text-gray-300 hover:border-white hover:text-white px-4 py-2 rounded-lg transition-colors duration-300"
                            >
                              No me interesa
                            </button>
                          </div>
                        </>
                      )}

                      {/* Tracks */}
                      {section.type === 'tracks' && (
                        <>
                          <div className="flex items-center space-x-4 mb-4">
                            <img
                              src={item.cover}
                              alt={item.title}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-bold text-white group-hover:text-oxblood transition-colors duration-300">
                                {item.title}
                              </h3>
                              <p className="text-gray-400 text-sm">{item.artist}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500">
                                <span>{item.plays.toLocaleString()} plays</span>
                                <span>{item.likes.toLocaleString()} likes</span>
                              </div>
                            </div>
                            <div className={`${getMatchColor(item.similarity)} font-bold text-lg`}>
                              {item.similarity}%
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-4">{item.reason}</p>
                          <div className="flex space-x-3">
                            <button
                              onClick={() => handlePlayTrack(item.id)}
                              className="flex-1 bg-oxblood hover:bg-grunge-red text-white py-2 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center space-x-2"
                            >
                              <Play className="w-4 h-4" />
                              <span>Reproducir</span>
                            </button>
                            <button
                              onClick={() => handleItemInteraction('track', item.id, 'like')}
                              className="border border-gray-500 text-gray-300 hover:border-red-500 hover:text-red-500 px-4 py-2 rounded-lg transition-colors duration-300"
                            >
                              <Heart className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      )}

                      {/* Collaborations */}
                      {section.type === 'collaborations' && (
                        <>
                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-bold text-white group-hover:text-oxblood transition-colors duration-300">
                                {item.title}
                              </h3>
                              <div className={`${getMatchColor(item.match)} font-bold text-sm`}>
                                {item.match}% match
                              </div>
                            </div>
                            <p className="text-gray-400 text-sm">por {item.initiator}</p>
                            <p className="text-gray-500 text-xs">{item.genres.join(', ')}</p>
                          </div>
                          <div className="space-y-2 text-sm text-gray-300 mb-4">
                            <div className="flex justify-between">
                              <span>Presupuesto:</span>
                              <span>${item.budget.min.toLocaleString()} - ${item.budget.max.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Deadline:</span>
                              <span>{new Date(item.deadline).toLocaleDateString('es-CL')}</span>
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-4">{item.reason}</p>
                          <button
                            onClick={() => handleJoinCollaboration(item.id)}
                            className="w-full bg-oxblood hover:bg-grunge-red text-white py-2 rounded-lg font-medium transition-colors duration-300"
                          >
                            Aplicar
                          </button>
                        </>
                      )}

                      {/* Events */}
                      {section.type === 'events' && (
                        <>
                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-bold text-white group-hover:text-oxblood transition-colors duration-300">
                                {item.title}
                              </h3>
                              <div className={`${getMatchColor(item.match)} font-bold text-sm`}>
                                {item.match}% match
                              </div>
                            </div>
                            <div className="space-y-1 text-sm text-gray-400">
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(item.date).toLocaleDateString('es-CL')}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4" />
                                <span>{item.venue} • {item.distance}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4" />
                                <span>{item.attending} asistentes</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-4">{item.reason}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-oxblood">
                              {item.price === 'free' ? 'Gratis' : `$${item.price.toLocaleString()}`}
                            </span>
                            <button
                              onClick={() => handleJoinEvent(item.id)}
                              className="bg-oxblood hover:bg-grunge-red text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
                            >
                              Asistir
                            </button>
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Feedback Section */}
        <div className="mt-16 bg-asphalt rounded-xl p-8 text-center">
          <h3 className="font-serif font-bold text-2xl text-white mb-4">
            ¿Qué te parecen estas recomendaciones?
          </h3>
          <p className="text-gray-300 mb-6">
            Tu feedback nos ayuda a mejorar las recomendaciones futuras
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>Excelentes</span>
            </button>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300">
              Buenas
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300">
              Necesitan mejorar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationEngine;