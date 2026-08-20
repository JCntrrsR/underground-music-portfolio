import React, { useState, useEffect } from 'react';
import { Instagram, Youtube, Music, Heart, MessageCircle, Share2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

interface SocialPost {
  id: number;
  platform: 'instagram' | 'youtube' | 'spotify';
  content: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  url: string;
}

const SocialFeed: React.FC = () => {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated social media posts
    const mockPosts: SocialPost[] = [
      {
        id: 1,
        platform: 'instagram',
        content: '🔥 Nueva sesión de freestyle en el estudio. La energía está al máximo! #FreestyleSantiago #RitmosDeLaCalle',
        image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
        likes: 234,
        comments: 45,
        shares: 12,
        timestamp: '2 horas',
        url: '#'
      },
      {
        id: 2,
        platform: 'youtube',
        content: 'Behind the scenes: Grabación de "Calles de Santiago" - Mira cómo creamos nuestro último hit',
        video: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600',
        likes: 1200,
        comments: 89,
        shares: 156,
        timestamp: '1 día',
        url: '#'
      },
      {
        id: 3,
        platform: 'spotify',
        content: '🎵 "Bassline Underground" ya está disponible en todas las plataformas. Dale play y cuéntanos qué te parece!',
        image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600',
        likes: 567,
        comments: 78,
        shares: 234,
        timestamp: '3 días',
        url: '#'
      },
      {
        id: 4,
        platform: 'instagram',
        content: 'Workshop de producción musical este sábado! Últimos cupos disponibles 🎛️ #BeatMaking #Santiago',
        image: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600',
        likes: 189,
        comments: 23,
        shares: 45,
        timestamp: '5 días',
        url: '#'
      }
    ];

    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const getPlatformIcon = (platform: SocialPost['platform']) => {
    switch (platform) {
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'youtube': return <Youtube className="w-5 h-5" />;
      case 'spotify': return <Music className="w-5 h-5" />;
    }
  };

  const getPlatformColor = (platform: SocialPost['platform']) => {
    switch (platform) {
      case 'instagram': return 'text-pink-500';
      case 'youtube': return 'text-red-500';
      case 'spotify': return 'text-green-500';
    }
  };

  const getPlatformName = (platform: SocialPost['platform']) => {
    switch (platform) {
      case 'instagram': return 'Instagram';
      case 'youtube': return 'YouTube';
      case 'spotify': return 'Spotify';
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-carbon">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood mx-auto"></div>
            <p className="text-gray-400 mt-4">Cargando feed social...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-carbon relative overflow-hidden">
      <div className="absolute inset-0 bg-grunge-texture opacity-5"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl text-white mb-4">
            Últimas Noticias
          </h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300">
            Mantente al día con nuestras últimas publicaciones y lanzamientos
          </p>
        </div>

        {/* Social Posts */}
        <div className="space-y-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-asphalt rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`${getPlatformColor(post.platform)} bg-carbon p-2 rounded-full`}>
                      {getPlatformIcon(post.platform)}
                    </div>
                    <div>
                      <p className="text-white font-medium">Ritmos de la Calle</p>
                      <p className="text-gray-400 text-sm">{getPlatformName(post.platform)} • {post.timestamp}</p>
                    </div>
                  </div>
                  <a
                    href={post.url}
                    className="text-gray-400 hover:text-oxblood transition-colors duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-gray-300 leading-relaxed mb-4">
                  {post.content}
                </p>
              </div>

              {/* Post Media */}
              {(post.image || post.video) && (
                <div className="relative group">
                  <img
                    src={post.image || post.video}
                    alt="Social media post"
                    className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {post.video && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/50 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Youtube className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Post Actions */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors duration-300">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">{post.likes.toLocaleString()}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-500 transition-colors duration-300">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-green-500 transition-colors duration-300">
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">{post.shares}</span>
                    </button>
                  </div>
                  <a
                    href={post.url}
                    className="text-oxblood hover:text-grunge-red font-medium text-sm transition-colors duration-300"
                  >
                    Ver en {getPlatformName(post.platform)}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Follow Us CTA */}
        <div className="mt-16 text-center">
          <div className="bg-asphalt rounded-2xl p-8">
            <h3 className="font-serif font-bold text-2xl text-white mb-4">
              Síguenos en Redes Sociales
            </h3>
            <p className="text-gray-300 mb-6">
              No te pierdas ninguna novedad, lanzamiento o evento en vivo
            </p>
            <div className="flex justify-center space-x-4">
              <a
                href="#"
                className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full transition-colors duration-300"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-colors duration-300"
              >
                <Youtube className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-colors duration-300"
              >
                <Music className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;