import React, { useState, useEffect } from 'react';
import { Trophy, Star, Zap, Target, Award, TrendingUp, Users, Music, Calendar, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement, UserAchievement, Leaderboard, Challenge } from '../../types';
import authService from '../../services/auth';
import { trackEvent } from '../../utils/analytics';

const GamificationSystem: React.FC = () => {
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [availableAchievements, setAvailableAchievements] = useState<Achievement[]>([]);
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([]);
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);
  const [userPoints, setUserPoints] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [activeTab, setActiveTab] = useState<'achievements' | 'leaderboards' | 'challenges'>('achievements');
  const [isLoading, setIsLoading] = useState(true);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadGamificationData();
  }, []);

  const loadGamificationData = async () => {
    setIsLoading(true);
    
    // Simulate API calls
    setTimeout(() => {
      // Mock user achievements
      const mockUserAchievements: UserAchievement[] = [
        {
          id: '1',
          userId: currentUser?.id || '',
          achievementId: 'first-track',
          achievement: {
            id: 'first-track',
            name: 'Primer Track',
            description: 'Sube tu primera canción a la plataforma',
            icon: '🎵',
            category: 'music',
            rarity: 'common',
            points: 100,
            requirements: { type: 'upload_track', value: 1 },
            unlockedBy: [],
            createdAt: '2024-01-01'
          },
          unlockedAt: '2024-01-15',
          progress: 100
        },
        {
          id: '2',
          userId: currentUser?.id || '',
          achievementId: 'social-butterfly',
          achievement: {
            id: 'social-butterfly',
            name: 'Mariposa Social',
            description: 'Conecta con 10 artistas diferentes',
            icon: '🦋',
            category: 'community',
            rarity: 'rare',
            points: 250,
            requirements: { type: 'connect_artists', value: 10 },
            unlockedBy: [],
            createdAt: '2024-01-01'
          },
          unlockedAt: '2024-02-01',
          progress: 100
        }
      ];

      // Mock available achievements
      const mockAvailableAchievements: Achievement[] = [
        {
          id: 'viral-hit',
          name: 'Hit Viral',
          description: 'Consigue 10,000 reproducciones en un track',
          icon: '🔥',
          category: 'music',
          rarity: 'epic',
          points: 500,
          requirements: { type: 'track_plays', value: 10000 },
          unlockedBy: [],
          createdAt: '2024-01-01'
        },
        {
          id: 'collaborator',
          name: 'Colaborador',
          description: 'Completa 5 colaboraciones exitosas',
          icon: '🤝',
          category: 'collaboration',
          rarity: 'rare',
          points: 300,
          requirements: { type: 'completed_collaborations', value: 5 },
          unlockedBy: [],
          createdAt: '2024-01-01'
        },
        {
          id: 'mentor',
          name: 'Mentor',
          description: 'Ayuda a 3 artistas nuevos en sus primeros pasos',
          icon: '🎓',
          category: 'community',
          rarity: 'legendary',
          points: 1000,
          requirements: { type: 'mentor_sessions', value: 3 },
          unlockedBy: [],
          createdAt: '2024-01-01'
        }
      ];

      // Mock leaderboards
      const mockLeaderboards: Leaderboard[] = [
        {
          id: 'monthly-plays',
          name: 'Reproducciones del Mes',
          type: 'monthly',
          category: 'plays',
          entries: [
            {
              rank: 1,
              userId: 'user-1',
              user: {
                id: 'user-1',
                displayName: 'MC Raíz',
                avatar: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100'
              } as any,
              score: 45000,
              change: 2
            },
            {
              rank: 2,
              userId: 'user-2',
              user: {
                id: 'user-2',
                displayName: 'DJ Voltaje',
                avatar: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=100'
              } as any,
              score: 38000,
              change: -1
            },
            {
              rank: 3,
              userId: 'user-3',
              user: {
                id: 'user-3',
                displayName: 'Productor Kike',
                avatar: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=100'
              } as any,
              score: 32000,
              change: 1
            }
          ],
          startDate: '2024-02-01',
          endDate: '2024-02-29',
          updatedAt: '2024-02-15'
        }
      ];

      // Mock active challenges
      const mockChallenges: Challenge[] = [
        {
          id: 'winter-vibes',
          title: 'Sonidos de Invierno',
          description: 'Crea un track que capture la esencia del invierno santiaguino',
          type: 'creative',
          difficulty: 'medium',
          startDate: '2024-02-01',
          endDate: '2024-02-29',
          requirements: ['Track original', 'Máximo 4 minutos', 'Temática invernal'],
          prizes: {
            first: 'Feature en playlist oficial + $100.000',
            second: 'Sesión de mastering gratis + $50.000',
            third: 'Promoción en redes + $25.000',
            participation: 'Badge exclusivo'
          },
          participants: ['user-1', 'user-2', 'user-3'],
          submissions: [],
          status: 'active',
          createdAt: '2024-02-01'
        },
        {
          id: 'collab-challenge',
          title: 'Mes de Colaboraciones',
          description: 'Completa 3 colaboraciones durante febrero',
          type: 'collaboration',
          difficulty: 'hard',
          startDate: '2024-02-01',
          endDate: '2024-02-29',
          requirements: ['3 colaboraciones completadas', 'Con artistas diferentes', 'Tracks finalizados'],
          prizes: {
            first: 'Sesión de grabación profesional',
            second: 'Mixing y mastering gratis',
            third: 'Promoción premium',
            participation: 'Puntos extra'
          },
          participants: ['user-1', 'user-4'],
          submissions: [],
          status: 'active',
          createdAt: '2024-02-01'
        }
      ];

      setUserAchievements(mockUserAchievements);
      setAvailableAchievements(mockAvailableAchievements);
      setLeaderboards(mockLeaderboards);
      setActiveChallenges(mockChallenges);
      setUserPoints(850);
      setUserLevel(3);
      setIsLoading(false);
    }, 1000);
  };

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 border-gray-400';
      case 'rare': return 'text-blue-400 border-blue-400';
      case 'epic': return 'text-purple-400 border-purple-400';
      case 'legendary': return 'text-yellow-400 border-yellow-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getDifficultyColor = (difficulty: Challenge['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      case 'expert': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (change < 0) return <TrendingUp className="w-4 h-4 text-red-400 transform rotate-180" />;
    return <span className="w-4 h-4 text-gray-400">-</span>;
  };

  const handleJoinChallenge = (challengeId: string) => {
    trackEvent('challenge_join', { challengeId });
    // Handle challenge join logic
  };

  const calculateLevelProgress = () => {
    const pointsForCurrentLevel = (userLevel - 1) * 1000;
    const pointsForNextLevel = userLevel * 1000;
    const progress = ((userPoints - pointsForCurrentLevel) / (pointsForNextLevel - pointsForCurrentLevel)) * 100;
    return Math.min(progress, 100);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-carbon flex items-center justify-center">
        <div className="text-center">
          <Trophy className="w-16 h-16 text-oxblood mx-auto mb-4" />
          <h2 className="font-serif font-bold text-2xl text-white mb-4">
            Únete al Sistema de Logros
          </h2>
          <p className="text-gray-400 mb-6">
            Inicia sesión para desbloquear logros, competir en rankings y participar en challenges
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
        {/* Header with User Stats */}
        <div className="text-center mb-12">
          <div className="bg-asphalt rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <img
                src={currentUser.avatar || 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100'}
                alt={currentUser.displayName}
                className="w-20 h-20 rounded-full object-cover border-4 border-oxblood"
              />
              <div className="text-left">
                <h1 className="font-serif font-bold text-3xl text-white">
                  {currentUser.displayName}
                </h1>
                <div className="flex items-center space-x-4 text-gray-300">
                  <span className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400" />
                    <span>Nivel {userLevel}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Zap className="w-5 h-5 text-oxblood" />
                    <span>{userPoints.toLocaleString()} puntos</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Level Progress */}
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Nivel {userLevel}</span>
                <span>Nivel {userLevel + 1}</span>
              </div>
              <div className="w-full bg-carbon rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-oxblood to-grunge-red h-3 rounded-full transition-all duration-500"
                  style={{ width: `${calculateLevelProgress()}%` }}
                ></div>
              </div>
              <div className="text-center text-sm text-gray-400 mt-2">
                {((userLevel * 1000) - userPoints).toLocaleString()} puntos para el siguiente nivel
              </div>
            </div>
          </div>

          <h2 className="font-serif font-bold text-4xl text-white mb-4">
            Sistema de Logros
          </h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Desbloquea logros, compite en rankings y participa en challenges exclusivos
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-asphalt rounded-lg p-1 flex space-x-1">
            {[
              { key: 'achievements', label: 'Logros', icon: <Award className="w-4 h-4" /> },
              { key: 'leaderboards', label: 'Rankings', icon: <Trophy className="w-4 h-4" /> },
              { key: 'challenges', label: 'Challenges', icon: <Target className="w-4 h-4" /> }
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

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Unlocked Achievements */}
              <div>
                <h3 className="font-serif font-bold text-2xl text-white mb-6 flex items-center space-x-2">
                  <Award className="w-6 h-6 text-oxblood" />
                  <span>Logros Desbloqueados ({userAchievements.length})</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userAchievements.map((userAchievement) => (
                    <motion.div
                      key={userAchievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`bg-asphalt rounded-xl p-6 border-2 ${getRarityColor(userAchievement.achievement.rarity)} shadow-lg`}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-3">{userAchievement.achievement.icon}</div>
                        <h4 className="font-bold text-white mb-2">{userAchievement.achievement.name}</h4>
                        <p className="text-gray-300 text-sm mb-4">{userAchievement.achievement.description}</p>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-medium ${getRarityColor(userAchievement.achievement.rarity).split(' ')[0]}`}>
                            {userAchievement.achievement.rarity.toUpperCase()}
                          </span>
                          <span className="text-oxblood font-bold">
                            +{userAchievement.achievement.points} pts
                          </span>
                        </div>
                        <div className="text-xs text-gray-400 mt-2">
                          Desbloqueado: {new Date(userAchievement.unlockedAt).toLocaleDateString('es-CL')}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Available Achievements */}
              <div>
                <h3 className="font-serif font-bold text-2xl text-white mb-6 flex items-center space-x-2">
                  <Target className="w-6 h-6 text-gray-400" />
                  <span>Próximos Logros</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableAchievements.map((achievement) => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-asphalt rounded-xl p-6 border-2 border-gray-600 shadow-lg opacity-75 hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-3 grayscale">{achievement.icon}</div>
                        <h4 className="font-bold text-white mb-2">{achievement.name}</h4>
                        <p className="text-gray-300 text-sm mb-4">{achievement.description}</p>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-medium ${getRarityColor(achievement.rarity).split(' ')[0]}`}>
                            {achievement.rarity.toUpperCase()}
                          </span>
                          <span className="text-oxblood font-bold">
                            +{achievement.points} pts
                          </span>
                        </div>
                        <div className="mt-4 bg-carbon rounded-lg p-2">
                          <div className="text-xs text-gray-400">Progreso: 0/{achievement.requirements.value}</div>
                          <div className="w-full bg-street-gray rounded-full h-2 mt-1">
                            <div className="bg-oxblood h-2 rounded-full" style={{ width: '0%' }}></div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'leaderboards' && (
            <motion.div
              key="leaderboards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {leaderboards.map((leaderboard) => (
                <div key={leaderboard.id} className="bg-asphalt rounded-xl p-6 mb-8">
                  <h3 className="font-serif font-bold text-2xl text-white mb-6 flex items-center space-x-2">
                    <Trophy className="w-6 h-6 text-oxblood" />
                    <span>{leaderboard.name}</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {leaderboard.entries.map((entry, index) => (
                      <motion.div
                        key={entry.userId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center space-x-4 p-4 rounded-lg ${
                          entry.rank <= 3 ? 'bg-gradient-to-r from-oxblood/20 to-grunge-red/20' : 'bg-carbon'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                          entry.rank === 1 ? 'bg-yellow-500 text-black' :
                          entry.rank === 2 ? 'bg-gray-400 text-black' :
                          entry.rank === 3 ? 'bg-orange-600 text-white' :
                          'bg-street-gray text-white'
                        }`}>
                          {entry.rank}
                        </div>
                        
                        <img
                          src={entry.user.avatar}
                          alt={entry.user.displayName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        
                        <div className="flex-1">
                          <h4 className="font-bold text-white">{entry.user.displayName}</h4>
                          <p className="text-gray-400 text-sm">{entry.score.toLocaleString()} reproducciones</p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {getChangeIcon(entry.change)}
                          <span className="text-gray-400 text-sm">
                            {Math.abs(entry.change)} pos.
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {activeChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-asphalt rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif font-bold text-xl text-white mb-2">
                        {challenge.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className={`${getDifficultyColor(challenge.difficulty)} font-medium`}>
                          {challenge.difficulty.toUpperCase()}
                        </span>
                        <span className="text-gray-400">
                          {challenge.participants.length} participantes
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-oxblood font-bold text-lg">
                        <Gift className="w-6 h-6 inline mr-1" />
                        Premios
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {challenge.description}
                  </p>

                  {/* Requirements */}
                  <div className="mb-4">
                    <h4 className="text-white font-medium text-sm mb-2">Requisitos:</h4>
                    <ul className="space-y-1">
                      {challenge.requirements.map((req, idx) => (
                        <li key={idx} className="text-gray-300 text-xs flex items-center space-x-2">
                          <span className="text-oxblood">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prizes */}
                  <div className="mb-6">
                    <h4 className="text-white font-medium text-sm mb-2">Premios:</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-500">🥇</span>
                        <span className="text-gray-300">{challenge.prizes.first}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-400">🥈</span>
                        <span className="text-gray-300">{challenge.prizes.second}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-orange-600">🥉</span>
                        <span className="text-gray-300">{challenge.prizes.third}</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>Termina: {new Date(challenge.endDate).toLocaleDateString('es-CL')}</span>
                      <span>
                        {Math.ceil((new Date(challenge.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} días restantes
                      </span>
                    </div>
                    <div className="w-full bg-carbon rounded-full h-2 mt-2">
                      <div 
                        className="bg-oxblood h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${((new Date().getTime() - new Date(challenge.startDate).getTime()) / 
                                   (new Date(challenge.endDate).getTime() - new Date(challenge.startDate).getTime())) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleJoinChallenge(challenge.id)}
                    className={`w-full py-3 rounded-lg font-semibold transition-colors duration-300 ${
                      challenge.participants.includes(currentUser?.id || '')
                        ? 'bg-green-600 text-white cursor-default'
                        : 'bg-oxblood hover:bg-grunge-red text-white'
                    }`}
                    disabled={challenge.participants.includes(currentUser?.id || '')}
                  >
                    {challenge.participants.includes(currentUser?.id || '') ? 'Ya Participas' : 'Unirse al Challenge'}
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GamificationSystem;