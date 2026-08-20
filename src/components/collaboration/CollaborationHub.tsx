import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, MapPin, Clock, DollarSign, Users, MessageCircle, Star, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Collaboration, User } from '../../types';
import authService from '../../services/auth';
import { trackEvent } from '../../utils/analytics';

const CollaborationHub: React.FC = () => {
  const [collaborations, setCollaborations] = useState<Collaboration[]>([]);
  const [filteredCollaborations, setFilteredCollaborations] = useState<Collaboration[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedExperience, setSelectedExperience] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadCollaborations();
  }, []);

  useEffect(() => {
    filterCollaborations();
  }, [collaborations, searchTerm, selectedGenre, selectedRole, selectedExperience]);

  const loadCollaborations = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockCollaborations: Collaboration[] = [
        {
          id: '1',
          title: 'Buscando MC para track de Trap',
          description: 'Tengo un beat de trap listo y necesito un MC con flow agresivo para completar el track. El tema va sobre la vida en el barrio y las luchas diarias.',
          type: 'track',
          status: 'open',
          initiatorId: 'user-2',
          participants: [],
          requirements: {
            roles: ['MC', 'Rapper'],
            genres: ['Trap', 'Hip-Hop'],
            experience: 'intermediate',
            location: 'Santiago, Chile',
            budget: {
              min: 50000,
              max: 150000,
              currency: 'CLP'
            }
          },
          timeline: {
            startDate: '2024-02-01',
            endDate: '2024-03-15',
            milestones: []
          },
          files: [],
          messages: [],
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15'
        },
        {
          id: '2',
          title: 'Productor para álbum conceptual',
          description: 'Estoy trabajando en un álbum conceptual sobre la migración en Chile. Busco un productor que pueda crear atmósferas emotivas y experimentales.',
          type: 'album',
          status: 'open',
          initiatorId: 'user-3',
          participants: [],
          requirements: {
            roles: ['Productor', 'Beatmaker'],
            genres: ['Hip-Hop', 'Experimental'],
            experience: 'advanced',
            budget: {
              min: 200000,
              max: 500000,
              currency: 'CLP'
            }
          },
          timeline: {
            startDate: '2024-02-15',
            endDate: '2024-06-30',
            milestones: []
          },
          files: [],
          messages: [],
          createdAt: '2024-01-10',
          updatedAt: '2024-01-10'
        },
        {
          id: '3',
          title: 'Colaboración para freestyle battle',
          description: 'Organizando una batalla de freestyle y necesito MCs que quieran participar. Evento en vivo con premios en efectivo.',
          type: 'live_performance',
          status: 'open',
          initiatorId: 'user-4',
          participants: [],
          requirements: {
            roles: ['MC', 'Freestyler'],
            genres: ['Freestyle', 'Hip-Hop'],
            experience: 'beginner',
            location: 'Santiago Centro'
          },
          timeline: {
            startDate: '2024-02-20',
            endDate: '2024-02-20',
            milestones: []
          },
          files: [],
          messages: [],
          createdAt: '2024-01-12',
          updatedAt: '2024-01-12'
        }
      ];
      
      setCollaborations(mockCollaborations);
      setIsLoading(false);
    }, 1000);
  };

  const filterCollaborations = () => {
    let filtered = collaborations.filter(collab => {
      const matchesSearch = collab.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           collab.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'all' || collab.requirements.genres.includes(selectedGenre);
      const matchesRole = selectedRole === 'all' || collab.requirements.roles.includes(selectedRole);
      const matchesExperience = selectedExperience === 'all' || collab.requirements.experience === selectedExperience;
      
      return matchesSearch && matchesGenre && matchesRole && matchesExperience;
    });

    setFilteredCollaborations(filtered);
  };

  const handleApplyToCollaboration = (collaborationId: string) => {
    if (!currentUser) {
      // Show login modal
      return;
    }

    trackEvent('collaboration_apply', { collaborationId });
    // Open application modal or send application
  };

  const handleCreateCollaboration = () => {
    if (!currentUser) {
      // Show login modal
      return;
    }

    setShowCreateModal(true);
    trackEvent('collaboration_create_start');
  };

  const getStatusColor = (status: Collaboration['status']) => {
    switch (status) {
      case 'open': return 'bg-green-600';
      case 'in_progress': return 'bg-yellow-600';
      case 'completed': return 'bg-blue-600';
      case 'cancelled': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const getStatusLabel = (status: Collaboration['status']) => {
    switch (status) {
      case 'open': return 'Abierto';
      case 'in_progress': return 'En Progreso';
      case 'completed': return 'Completado';
      case 'cancelled': return 'Cancelado';
      default: return 'Desconocido';
    }
  };

  const getTypeIcon = (type: Collaboration['type']) => {
    switch (type) {
      case 'track': return '🎵';
      case 'album': return '💿';
      case 'live_performance': return '🎤';
      case 'video': return '🎬';
      default: return '🎶';
    }
  };

  const genres = ['all', 'Hip-Hop', 'Trap', 'Reggaeton', 'R&B', 'Electronic', 'Experimental'];
  const roles = ['all', 'MC', 'Rapper', 'Productor', 'Beatmaker', 'DJ', 'Cantante', 'Instrumentista'];
  const experiences = ['all', 'beginner', 'intermediate', 'advanced', 'professional'];

  return (
    <div className="min-h-screen bg-carbon py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-white mb-4">
            Hub de Colaboraciones
          </h1>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Conecta con otros artistas, encuentra colaboradores perfectos y crea música increíble juntos
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleCreateCollaboration}
              className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Colaboración</span>
            </button>
            
            <div className="text-gray-400">
              {filteredCollaborations.length} colaboraciones disponibles
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar colaboraciones..."
                className="bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300 w-64"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-asphalt rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Género</label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full bg-carbon border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>
                    {genre === 'all' ? 'Todos los géneros' : genre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Rol</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full bg-carbon border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
              >
                {roles.map(role => (
                  <option key={role} value={role}>
                    {role === 'all' ? 'Todos los roles' : role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Experiencia</label>
              <select
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
                className="w-full bg-carbon border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
              >
                {experiences.map(exp => (
                  <option key={exp} value={exp}>
                    {exp === 'all' ? 'Todos los niveles' : 
                     exp === 'beginner' ? 'Principiante' :
                     exp === 'intermediate' ? 'Intermedio' :
                     exp === 'advanced' ? 'Avanzado' : 'Profesional'}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedGenre('all');
                  setSelectedRole('all');
                  setSelectedExperience('all');
                }}
                className="w-full border border-gray-500 text-gray-300 hover:border-white hover:text-white px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>

        {/* Collaborations Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredCollaborations.map((collaboration, index) => (
                <motion.div
                  key={collaboration.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-asphalt rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{getTypeIcon(collaboration.type)}</span>
                        <div>
                          <span className={`${getStatusColor(collaboration.status)} text-white px-2 py-1 rounded-full text-xs font-medium`}>
                            {getStatusLabel(collaboration.status)}
                          </span>
                        </div>
                      </div>
                      <div className="text-gray-400 text-sm">
                        {new Date(collaboration.createdAt).toLocaleDateString('es-CL')}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-serif font-bold text-xl text-white mb-3 group-hover:text-oxblood transition-colors duration-300">
                      {collaboration.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                      {collaboration.description}
                    </p>

                    {/* Requirements */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Users className="w-4 h-4 text-oxblood" />
                        <span className="text-gray-300">
                          {collaboration.requirements.roles.join(', ')}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-oxblood" />
                        <span className="text-gray-300">
                          {collaboration.requirements.genres.join(', ')}
                        </span>
                      </div>

                      {collaboration.requirements.location && (
                        <div className="flex items-center space-x-2 text-sm">
                          <MapPin className="w-4 h-4 text-oxblood" />
                          <span className="text-gray-300">
                            {collaboration.requirements.location}
                          </span>
                        </div>
                      )}

                      {collaboration.requirements.budget && (
                        <div className="flex items-center space-x-2 text-sm">
                          <DollarSign className="w-4 h-4 text-oxblood" />
                          <span className="text-gray-300">
                            ${collaboration.requirements.budget.min.toLocaleString()} - ${collaboration.requirements.budget.max.toLocaleString()} {collaboration.requirements.budget.currency}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-oxblood" />
                        <span className="text-gray-300">
                          {new Date(collaboration.timeline.endDate).toLocaleDateString('es-CL')}
                        </span>
                      </div>
                    </div>

                    {/* Experience Level */}
                    <div className="mb-4">
                      <span className="bg-carbon text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                        {collaboration.requirements.experience === 'beginner' ? 'Principiante' :
                         collaboration.requirements.experience === 'intermediate' ? 'Intermedio' :
                         collaboration.requirements.experience === 'advanced' ? 'Avanzado' : 'Profesional'}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleApplyToCollaboration(collaboration.id)}
                        className="flex-1 bg-oxblood hover:bg-grunge-red text-white py-2 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Aplicar</span>
                      </button>
                      
                      <button className="border border-gray-500 text-gray-300 hover:border-oxblood hover:text-oxblood px-4 py-2 rounded-lg transition-colors duration-300">
                        Ver Más
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredCollaborations.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <h3 className="font-serif font-bold text-2xl text-white mb-2">
              No se encontraron colaboraciones
            </h3>
            <p className="text-gray-400 mb-6">
              Intenta ajustar tus filtros o crea una nueva colaboración
            </p>
            <button
              onClick={handleCreateCollaboration}
              className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
            >
              Crear Nueva Colaboración
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollaborationHub;