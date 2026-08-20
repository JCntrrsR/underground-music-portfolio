import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Heart, Share2, MessageCircle, Calendar, MapPin, Music, Users, Star, Verified, Instagram, Youtube, Music2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ArtistProfile as ArtistProfileType, Track, MediaItem } from '../../types';
import { trackEvent } from '../../utils/analytics';

const ArtistProfile: React.FC = () => {
  const { artistId } = useParams<{ artistId: string }>();
  const [artist, setArtist] = useState<ArtistProfileType | null>(null);
  const [activeTab, setActiveTab] = useState<'music' | 'videos' | 'photos' | 'collaborations' | 'about'>('music');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadArtistProfile();
  }, [artistId]);

  const loadArtistProfile = async () => {
    setIsLoading(true);
    
    // Simulate API call - replace with real API
    setTimeout(() => {
      const mockArtist: ArtistProfileType = {
        id: artistId || '1',
        userId: 'user-1',
        stageName: 'MC Raíz',
        realName: 'Carlos Mendoza',
        bio: 'MC con más de 8 años en la escena underground chilena. Mi música refleja la realidad de las calles de Santiago, combinando letras conscientes con beats innovadores. Siempre buscando colaboraciones auténticas que aporten a la cultura hip-hop nacional.',
        genres: ['Rap', 'Hip-Hop', 'Trap'],
        influences: ['Tiro de Gracia', 'Makiza', 'Kendrick Lamar', 'J. Cole'],
        location: 'Santiago, Chile',
        avatar: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=400',
        coverImage: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200',
        socialLinks: {
          instagram: '@mcraiz_oficial',
          youtube: 'MC Raíz Official',
          spotify: 'MC Raíz',
          soundcloud: 'mcraiz'
        },
        stats: {
          totalPlays: 125000,
          totalLikes: 8500,
          followers: 3200,
          collaborations: 15
        },
        portfolio: {
          tracks: [
            {
              id: '1',
              title: 'Calles de Santiago',
              artist: 'MC Raíz',
              artistId: '1',
              duration: 225,
              audioUrl: '#',
              cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
              genre: ['Rap'],
              releaseDate: '2024-01-15',
              plays: 45000,
              likes: 2100,
              isExclusive: false,
              credits: [],
              tags: ['conscious rap', 'santiago', 'street']
            }
          ],
          videos: [
            {
              id: '1',
              type: 'video',
              url: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
              title: 'Calles de Santiago - Video Oficial',
              description: 'Video oficial grabado en las calles de Santiago Centro',
              tags: ['music video', 'santiago'],
              createdAt: '2024-01-15'
            }
          ],
          photos: [
            {
              id: '1',
              type: 'image',
              url: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=400',
              title: 'Sesión de fotos promocional',
              tags: ['promo', 'portrait'],
              createdAt: '2024-01-10'
            }
          ],
          collaborations: []
        },
        availability: {
          isAvailable: true,
          calendar: [],
          rates: {
            feature: 150000,
            production: 0,
            mixing: 0
          }
        },
        verification: {
          isVerified: true,
          verifiedAt: '2023-12-01',
          badges: ['Original Member', 'Top Collaborator']
        },
        createdAt: '2023-01-01',
        updatedAt: '2024-01-15'
      };
      
      setArtist(mockArtist);
      setIsLoading(false);
    }, 1000);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    trackEvent('artist_follow', { 
      artistId: artist?.id, 
      action: !isFollowing ? 'follow' : 'unfollow' 
    });
  };

  const handleCollaborate = () => {
    trackEvent('collaboration_interest', { artistId: artist?.id });
    // Open collaboration modal or redirect
  };

  const handleShare = async () => {
    if (navigator.share && artist) {
      try {
        await navigator.share({
          title: `${artist.stageName} - Ritmos de la Calle`,
          text: artist.bio,
          url: window.location.href
        });
        trackEvent('artist_share', { artistId: artist.id, method: 'native' });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      trackEvent('artist_share', { artistId: artist?.id, method: 'clipboard' });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-carbon flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="min-h-screen bg-carbon flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Artista no encontrado</h2>
          <p className="text-gray-400">El perfil que buscas no existe o ha sido eliminado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-carbon">
      {/* Cover Image & Header */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={artist.coverImage}
          alt={`${artist.stageName} cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/50 to-transparent"></div>
        
        {/* Artist Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end space-x-6">
              <div className="relative">
                <img
                  src={artist.avatar}
                  alt={artist.stageName}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-2xl"
                />
                {artist.verification.isVerified && (
                  <div className="absolute -top-2 -right-2 bg-oxblood rounded-full p-2">
                    <Verified className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="font-serif font-bold text-4xl text-white">
                    {artist.stageName}
                  </h1>
                  {artist.verification.badges.map((badge, index) => (
                    <span
                      key={index}
                      className="bg-oxblood text-white px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center space-x-4 text-gray-300 mb-4">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{artist.location}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Music className="w-4 h-4" />
                    <span>{artist.genres.join(', ')}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{artist.stats.followers.toLocaleString()} seguidores</span>
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-6 mb-6">
                  <div className="text-center">
                    <div className="font-bold text-2xl text-oxblood">
                      {(artist.stats.totalPlays / 1000).toFixed(0)}K
                    </div>
                    <div className="text-gray-400 text-sm">Reproducciones</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-2xl text-oxblood">
                      {(artist.stats.totalLikes / 1000).toFixed(1)}K
                    </div>
                    <div className="text-gray-400 text-sm">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-2xl text-oxblood">
                      {artist.stats.collaborations}
                    </div>
                    <div className="text-gray-400 text-sm">Colaboraciones</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-2xl text-oxblood">
                      {artist.portfolio.tracks.length}
                    </div>
                    <div className="text-gray-400 text-sm">Tracks</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleFollow}
                    className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 ${
                      isFollowing
                        ? 'bg-gray-600 text-white hover:bg-gray-700'
                        : 'bg-oxblood text-white hover:bg-grunge-red'
                    }`}
                  >
                    {isFollowing ? 'Siguiendo' : 'Seguir'}
                  </button>
                  
                  <button
                    onClick={handleCollaborate}
                    className="border border-oxblood text-oxblood hover:bg-oxblood hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Colaborar</span>
                  </button>
                  
                  <button
                    onClick={handleShare}
                    className="border border-gray-500 text-gray-300 hover:border-white hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>Compartir</span>
                  </button>

                  {artist.availability.isAvailable && (
                    <div className="flex items-center space-x-2 bg-green-600/20 border border-green-600 rounded-lg px-4 py-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-400 font-medium">Disponible para colaboraciones</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 bg-asphalt rounded-lg p-1">
          {[
            { key: 'music', label: 'Música', icon: Music },
            { key: 'videos', label: 'Videos', icon: Play },
            { key: 'photos', label: 'Fotos', icon: Star },
            { key: 'collaborations', label: 'Colaboraciones', icon: Users },
            { key: 'about', label: 'Acerca de', icon: MessageCircle }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === key
                  ? 'bg-oxblood text-white'
                  : 'text-gray-400 hover:text-white hover:bg-street-gray'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'music' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artist.portfolio.tracks.map((track) => (
                <div
                  key={track.id}
                  className="bg-asphalt rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-oxblood rounded-full p-4">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white mb-2">{track.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>{track.plays.toLocaleString()} plays</span>
                      <span>{track.likes.toLocaleString()} likes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {artist.portfolio.videos.map((video) => (
                <div
                  key={video.id}
                  className="bg-asphalt rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={video.url}
                      alt={video.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/50 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white mb-2">{video.title}</h3>
                    <p className="text-gray-400 text-sm">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-asphalt rounded-xl p-6 mb-6">
                  <h3 className="font-serif font-bold text-2xl text-white mb-4">Biografía</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">{artist.bio}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-white mb-3">Géneros</h4>
                      <div className="flex flex-wrap gap-2">
                        {artist.genres.map((genre, index) => (
                          <span
                            key={index}
                            className="bg-oxblood text-white px-3 py-1 rounded-full text-sm"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-white mb-3">Influencias</h4>
                      <div className="space-y-1">
                        {artist.influences.map((influence, index) => (
                          <div key={index} className="text-gray-300 text-sm">
                            {influence}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {artist.availability.isAvailable && (
                  <div className="bg-asphalt rounded-xl p-6">
                    <h3 className="font-serif font-bold text-2xl text-white mb-4">Tarifas de Colaboración</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-carbon rounded-lg">
                        <div className="font-bold text-xl text-oxblood mb-2">
                          ${artist.availability.rates.feature.toLocaleString()}
                        </div>
                        <div className="text-gray-400 text-sm">Feature</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="bg-asphalt rounded-xl p-6">
                  <h3 className="font-serif font-bold text-xl text-white mb-4">Redes Sociales</h3>
                  <div className="space-y-3">
                    {artist.socialLinks.instagram && (
                      <a
                        href="#"
                        className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300"
                      >
                        <Instagram className="w-5 h-5" />
                        <span>{artist.socialLinks.instagram}</span>
                      </a>
                    )}
                    {artist.socialLinks.youtube && (
                      <a
                        href="#"
                        className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300"
                      >
                        <Youtube className="w-5 h-5" />
                        <span>{artist.socialLinks.youtube}</span>
                      </a>
                    )}
                    {artist.socialLinks.spotify && (
                      <a
                        href="#"
                        className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300"
                      >
                        <Music2 className="w-5 h-5" />
                        <span>{artist.socialLinks.spotify}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ArtistProfile;