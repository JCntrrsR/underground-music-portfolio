import React, { useState, useEffect } from 'react';
import { Play, Pause, ShoppingCart, Heart, Download, Filter, Search, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beat, BeatLicense } from '../../types';
import authService from '../../services/auth';
import apiService from '../../services/api';
import toast from 'react-hot-toast';

interface BeatMarketplaceProps {
  isOpen: boolean;
  onClose: () => void;
}

const BeatMarketplace: React.FC<BeatMarketplaceProps> = ({ isOpen, onClose }) => {
  const [beats, setBeats] = useState<Beat[]>([]);
  const [filteredBeats, setFilteredBeats] = useState<Beat[]>([]);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'price_low' | 'price_high'>('newest');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBeat, setSelectedBeat] = useState<Beat | null>(null);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    if (isOpen) {
      loadBeats();
    }
  }, [isOpen]);

  useEffect(() => {
    filterAndSortBeats();
  }, [beats, searchTerm, selectedGenre, priceRange, sortBy]);

  const loadBeats = async () => {
    setIsLoading(true);
    try {
      const response = await apiService.getBeats();
      if (response.success) {
        setBeats(response.data as Beat[]);
      }
    } catch (error) {
      console.error('Error loading beats:', error);
      toast.error('Error al cargar beats');
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSortBeats = () => {
    let filtered = beats.filter(beat => {
      const matchesSearch = beat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           beat.producer.displayName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'all' || beat.genre.includes(selectedGenre);
      const matchesPrice = beat.price >= priceRange[0] && beat.price <= priceRange[1];
      
      return matchesSearch && matchesGenre && matchesPrice;
    });

    // Sort beats
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'popular':
          return b.plays - a.plays;
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

    setFilteredBeats(filtered);
  };

  const handlePlayBeat = (beatId: string) => {
    if (currentlyPlaying === beatId) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(beatId);
      // In a real implementation, you'd start audio playback here
    }
  };

  const handleLikeBeat = async (beatId: string) => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para dar like');
      return;
    }

    try {
      // API call would go here
      setBeats(prev =>
        prev.map(beat =>
          beat.id === beatId
            ? { ...beat, likes: beat.likes + 1 }
            : beat
        )
      );
      toast.success('Beat agregado a favoritos');
    } catch (error) {
      console.error('Error liking beat:', error);
      toast.error('Error al dar like');
    }
  };

  const handlePurchaseBeat = async (beat: Beat, licenseType: string) => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para comprar');
      return;
    }

    try {
      const response = await apiService.purchaseBeat(beat.id, licenseType);
      if (response.success) {
        toast.success('¡Compra realizada exitosamente!');
        // Redirect to download or payment confirmation
      }
    } catch (error) {
      console.error('Error purchasing beat:', error);
      toast.error('Error al procesar la compra');
    }
  };

  const genres = ['all', 'trap', 'rap', 'reggaeton', 'drill', 'boom bap', 'lo-fi'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-carbon rounded-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-asphalt">
          <h2 className="font-serif font-bold text-3xl text-white">
            Beat Marketplace
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            ✕
          </button>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-asphalt">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar beats..."
                className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
              />
            </div>

            {/* Genre Filter */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-asphalt border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre === 'all' ? 'Todos los géneros' : genre.charAt(0).toUpperCase() + genre.slice(1)}
                </option>
              ))}
            </select>

            {/* Price Range */}
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-gray-400" />
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="flex-1"
              />
              <span className="text-gray-400 text-sm">${priceRange[1]}</span>
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-asphalt border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
            >
              <option value="newest">Más recientes</option>
              <option value="popular">Más populares</option>
              <option value="price_low">Precio: menor a mayor</option>
              <option value="price_high">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* Beats Grid */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBeats.map((beat) => (
                <motion.div
                  key={beat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-asphalt rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={beat.cover}
                      alt={beat.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => handlePlayBeat(beat.id)}
                        className="bg-oxblood hover:bg-grunge-red text-white p-3 rounded-full transition-colors duration-300"
                      >
                        {currentlyPlaying === beat.id ? (
                          <Pause className="w-6 h-6" />
                        ) : (
                          <Play className="w-6 h-6" />
                        )}
                      </button>
                    </div>
                    
                    {/* Beat Info Overlay */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <div className="bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-white text-xs font-medium">{beat.bpm} BPM</span>
                      </div>
                      <div className="bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-white text-xs font-medium">{beat.key}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-serif font-bold text-lg text-white mb-1 group-hover:text-oxblood transition-colors duration-300">
                      {beat.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">
                      por {beat.producer.displayName}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>{beat.plays.toLocaleString()} plays</span>
                      <span>{beat.genre.join(', ')}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleLikeBeat(beat.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors duration-300"
                        >
                          <Heart className="w-4 h-4" />
                        </button>
                        <span className="text-gray-400 text-sm">{beat.likes}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-oxblood">${beat.price}</span>
                        <button
                          onClick={() => setSelectedBeat(beat)}
                          className="bg-oxblood hover:bg-grunge-red text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-300 flex items-center space-x-1"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Comprar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Purchase Modal */}
      {selectedBeat && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-60 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-carbon rounded-2xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-bold text-xl text-white">
                  Licencias Disponibles
                </h3>
                <button
                  onClick={() => setSelectedBeat(null)}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {selectedBeat.licenses.map((license, index) => (
                  <div
                    key={index}
                    className="bg-asphalt rounded-lg p-4 border border-street-gray hover:border-oxblood transition-colors duration-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-white capitalize">
                        {license.type}
                      </h4>
                      <span className="font-bold text-oxblood text-lg">
                        ${license.price}
                      </span>
                    </div>
                    
                    <ul className="text-gray-300 text-sm space-y-1 mb-4">
                      {license.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <span className="text-green-500">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handlePurchaseBeat(selectedBeat, license.type)}
                      className="w-full bg-oxblood hover:bg-grunge-red text-white py-2 rounded-lg font-medium transition-colors duration-300"
                    >
                      Comprar Licencia {license.type}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BeatMarketplace;