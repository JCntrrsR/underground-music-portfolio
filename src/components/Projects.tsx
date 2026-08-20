import React, { useState } from 'react';
import { Play, ExternalLink, Calendar, Music2, Download, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { trackMusicPlay } from '../utils/analytics';

interface Project {
  id: number;
  title: string;
  artist: string;
  year: number;
  genre: string;
  cover: string;
  description: string;
  spotifyUrl: string;
  downloadUrl?: string;
  featured?: boolean;
  duration?: string;
  plays?: number;
}

interface ProjectsProps {
  onTrackPlay?: (track: any) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onTrackPlay }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'rap' | 'trap' | 'electronica'>('all');

  const projects: Project[] = [
    {
      id: 1,
      title: "Calles de Santiago",
      artist: "MC Raíz",
      year: 2024,
      genre: "Rap",
      cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Un viaje sonoro por las calles de Santiago, retratando la realidad urbana con beats crudos y letras conscientes.",
      spotifyUrl: "#",
      downloadUrl: "#",
      featured: true,
      duration: "3:45",
      plays: 12500
    },
    {
      id: 2,
      title: "Noches de Freestyle",
      artist: "Colectivo RDC",
      year: 2024,
      genre: "Trap",
      cover: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Compilado de las mejores batallas y freestyle sessions grabadas en vivo.",
      spotifyUrl: "#",
      duration: "4:12",
      plays: 8900
    },
    {
      id: 3,
      title: "Bassline Underground",
      artist: "DJ Voltaje",
      year: 2023,
      genre: "Electrónica",
      cover: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Beats experimentales que fusionan la electrónica con sonidos urbanos latinos.",
      spotifyUrl: "#",
      duration: "5:23",
      plays: 15600
    },
    {
      id: 4,
      title: "Barrio Beats",
      artist: "Productor Kike",
      year: 2023,
      genre: "Rap",
      cover: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Instrumentales que capturan la esencia del hip-hop chileno.",
      spotifyUrl: "#",
      duration: "3:28",
      plays: 6700
    },
    {
      id: 5,
      title: "Resistencia",
      artist: "La Voz del Pueblo",
      year: 2023,
      genre: "Rap",
      cover: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Mensaje social y político através del rap comprometido.",
      spotifyUrl: "#",
      duration: "4:05",
      plays: 9200
    },
    {
      id: 6,
      title: "Beats Nocturnos",
      artist: "Night Producer",
      year: 2022,
      genre: "Electrónica",
      cover: "https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Sonidos ambient y lo-fi para las madrugadas urbanas.",
      spotifyUrl: "#",
      duration: "6:15",
      plays: 11300
    }
  ];

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.genre.toLowerCase().includes(filter);
  });

  const handlePlayTrack = (project: Project) => {
    trackMusicPlay(project.title, project.artist);
    
    if (onTrackPlay) {
      onTrackPlay({
        id: project.id,
        title: project.title,
        artist: project.artist,
        duration: project.duration || "0:00",
        audioUrl: "#", // Would be actual audio URL
        cover: project.cover
      });
    }
  };

  const handleShare = async (project: Project) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${project.title} - ${project.artist}`,
          text: project.description,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <section id="proyectos" className="py-20 bg-asphalt relative overflow-hidden">
      <div className="absolute inset-0 bg-grunge-texture opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4"
          >
            Nuestra Discografía
          </motion.h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Desde trap hasta electrónica experimental, cada lanzamiento cuenta una historia de la calle
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-carbon rounded-lg p-1 flex space-x-1 overflow-x-auto">
            {[
              { key: 'all', label: 'Todos' },
              { key: 'rap', label: 'Rap' },
              { key: 'trap', label: 'Trap' },
              { key: 'electronica', label: 'Electrónica' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-6 py-2 rounded-md font-sans font-medium transition-all duration-300 whitespace-nowrap ${
                  filter === key
                    ? 'bg-oxblood text-white'
                    : 'text-gray-400 hover:text-white hover:bg-asphalt'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Project */}
        {projects.find(p => p.featured) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="bg-carbon rounded-2xl overflow-hidden shadow-2xl">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative group">
                  <img 
                    src={projects.find(p => p.featured)!.cover} 
                    alt={projects.find(p => p.featured)!.title}
                    className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-oxblood/20 group-hover:bg-oxblood/40 transition-colors duration-300"></div>
                  <button 
                    onClick={() => handlePlayTrack(projects.find(p => p.featured)!)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </button>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="inline-block bg-oxblood text-white px-3 py-1 rounded-full text-sm font-sans font-medium uppercase tracking-wide">
                      Destacado
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-3xl text-white mb-2">
                    {projects.find(p => p.featured)!.title}
                  </h3>
                  <p className="font-sans text-oxblood text-lg mb-2">
                    {projects.find(p => p.featured)!.artist}
                  </p>
                  <div className="flex items-center space-x-4 text-gray-400 text-sm mb-4">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{projects.find(p => p.featured)!.year}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Music2 className="w-4 h-4" />
                      <span>{projects.find(p => p.featured)!.genre}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Play className="w-4 h-4" />
                      <span>{projects.find(p => p.featured)!.plays?.toLocaleString()} plays</span>
                    </span>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {projects.find(p => p.featured)!.description}
                  </p>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handlePlayTrack(projects.find(p => p.featured)!)}
                      className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-sans font-semibold transition-colors duration-300 flex items-center space-x-2"
                    >
                      <Play className="w-5 h-5" />
                      <span>Reproducir</span>
                    </button>
                    <button 
                      onClick={() => handleShare(projects.find(p => p.featured)!)}
                      className="border border-gray-500 hover:border-oxblood text-gray-300 hover:text-oxblood px-6 py-3 rounded-lg font-sans transition-colors duration-300 flex items-center space-x-2"
                    >
                      <Share2 className="w-5 h-5" />
                      <span>Compartir</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.filter(p => !p.featured).map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-carbon rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img 
                  src={project.cover} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <button 
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  onClick={() => handlePlayTrack(project)}
                >
                  <div className="bg-oxblood rounded-full p-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </button>
                
                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.downloadUrl && (
                    <button className="bg-black/50 backdrop-blur-sm rounded-full p-2 text-white hover:bg-oxblood transition-colors duration-300">
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                  <button 
                    onClick={() => handleShare(project)}
                    className="bg-black/50 backdrop-blur-sm rounded-full p-2 text-white hover:bg-oxblood transition-colors duration-300"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-serif font-bold text-xl text-white mb-1 group-hover:text-oxblood transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="font-sans text-gray-400 mb-3">{project.artist}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{project.year}</span>
                  </span>
                  <span className="bg-street-gray px-2 py-1 rounded text-xs font-medium uppercase tracking-wide">
                    {project.genre}
                  </span>
                </div>
                
                {project.plays && (
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{project.duration}</span>
                    <span>{project.plays.toLocaleString()} plays</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="border border-oxblood text-oxblood hover:bg-oxblood hover:text-white px-8 py-3 rounded-lg font-sans font-semibold transition-all duration-300 transform hover:scale-105">
            Ver más proyectos
          </button>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-carbon rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative">
              <img 
                src={selectedProject.cover} 
                alt={selectedProject.title}
                className="w-full h-64 object-cover"
              />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-black/50 rounded-full p-2 text-white hover:bg-black/70 transition-colors duration-300"
              >
                <ExternalLink className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8">
              <h3 className="font-serif font-bold text-3xl text-white mb-2">
                {selectedProject.title}
              </h3>
              <p className="font-sans text-oxblood text-xl mb-4">
                {selectedProject.artist}
              </p>
              
              <div className="flex items-center space-x-4 text-gray-400 text-sm mb-6">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedProject.year}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Music2 className="w-4 h-4" />
                  <span>{selectedProject.genre}</span>
                </span>
                {selectedProject.plays && (
                  <span className="flex items-center space-x-1">
                    <Play className="w-4 h-4" />
                    <span>{selectedProject.plays.toLocaleString()} plays</span>
                  </span>
                )}
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                {selectedProject.description}
              </p>
              
              <div className="flex space-x-4">
                <button 
                  onClick={() => handlePlayTrack(selectedProject)}
                  className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-sans font-semibold transition-colors duration-300 flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Reproducir</span>
                </button>
                <button 
                  onClick={() => handleShare(selectedProject)}
                  className="border border-oxblood text-oxblood hover:bg-oxblood hover:text-white px-6 py-3 rounded-lg font-sans transition-colors duration-300 flex items-center space-x-2"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Compartir</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Projects;