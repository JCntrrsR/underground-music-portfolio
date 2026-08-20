import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Users, ExternalLink, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  price: string;
  description: string;
  image: string;
  ticketUrl: string;
  capacity: number;
  attending: number;
  type: 'concert' | 'freestyle' | 'workshop' | 'collaboration';
}

const LiveEvents: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    // Simulated events data
    const mockEvents: Event[] = [
      {
        id: 1,
        title: "Freestyle Battle Night",
        date: "2024-02-15",
        time: "21:00",
        venue: "Club Underground",
        address: "Providencia 1234, Santiago",
        price: "Entrada libre",
        description: "Batalla de freestyle con los mejores MCs de Santiago. Inscripciones abiertas hasta las 20:30.",
        image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600",
        ticketUrl: "#",
        capacity: 150,
        attending: 89,
        type: 'freestyle'
      },
      {
        id: 2,
        title: "Lanzamiento: Calles de Santiago",
        date: "2024-02-22",
        time: "20:00",
        venue: "Sala SCD",
        address: "Alameda 123, Santiago Centro",
        price: "$8.000",
        description: "Presentación oficial del nuevo álbum con show en vivo de todo el colectivo.",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600",
        ticketUrl: "#",
        capacity: 300,
        attending: 245,
        type: 'concert'
      },
      {
        id: 3,
        title: "Workshop: Producción de Beats",
        date: "2024-03-01",
        time: "15:00",
        venue: "Estudio RDC",
        address: "Ñuñoa 567, Santiago",
        price: "$15.000",
        description: "Taller intensivo de producción musical con Productor Kike. Cupos limitados.",
        image: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600",
        ticketUrl: "#",
        capacity: 20,
        attending: 18,
        type: 'workshop'
      }
    ];
    setEvents(mockEvents);
  }, []);

  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const today = new Date();
    
    if (filter === 'upcoming') return eventDate >= today;
    if (filter === 'past') return eventDate < today;
    return true;
  });

  const getEventTypeColor = (type: Event['type']) => {
    switch (type) {
      case 'concert': return 'bg-oxblood';
      case 'freestyle': return 'bg-purple-600';
      case 'workshop': return 'bg-green-600';
      case 'collaboration': return 'bg-blue-600';
      default: return 'bg-gray-600';
    }
  };

  const getEventTypeLabel = (type: Event['type']) => {
    switch (type) {
      case 'concert': return 'Concierto';
      case 'freestyle': return 'Freestyle';
      case 'workshop': return 'Workshop';
      case 'collaboration': return 'Colaboración';
      default: return 'Evento';
    }
  };

  return (
    <section className="py-20 bg-asphalt relative overflow-hidden">
      <div className="absolute inset-0 bg-grunge-texture opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Eventos en Vivo
          </h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Únete a nuestras presentaciones, battles de freestyle y workshops exclusivos
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-carbon rounded-lg p-1 flex space-x-1">
            {[
              { key: 'upcoming', label: 'Próximos' },
              { key: 'all', label: 'Todos' },
              { key: 'past', label: 'Pasados' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-6 py-2 rounded-md font-sans font-medium transition-all duration-300 ${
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

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-carbon rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`${getEventTypeColor(event.type)} text-white px-3 py-1 rounded-full text-sm font-medium uppercase tracking-wide`}>
                    {getEventTypeLabel(event.type)}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <button className="bg-black/50 backdrop-blur-sm rounded-full p-2 text-white hover:bg-oxblood transition-colors duration-300">
                    <Bell className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif font-bold text-xl text-white mb-2 group-hover:text-oxblood transition-colors duration-300">
                  {event.title}
                </h3>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{new Date(event.date).toLocaleDateString('es-CL')} • {event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{event.attending}/{event.capacity} asistentes</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                  {event.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-oxblood text-lg">
                    {event.price}
                  </span>
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="bg-oxblood hover:bg-grunge-red text-white px-4 py-2 rounded-lg font-sans font-medium transition-colors duration-300 flex items-center space-x-2"
                  >
                    <span>Ver más</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

                {/* Attendance Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Asistencia</span>
                    <span>{Math.round((event.attending / event.capacity) * 100)}%</span>
                  </div>
                  <div className="w-full bg-asphalt rounded-full h-2">
                    <div
                      className="bg-oxblood h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(event.attending / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-carbon rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 bg-black/50 rounded-full p-2 text-white hover:bg-black/70 transition-colors duration-300"
                >
                  <ExternalLink className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className={`${getEventTypeColor(selectedEvent.type)} text-white px-3 py-1 rounded-full text-sm font-medium uppercase tracking-wide`}>
                    {getEventTypeLabel(selectedEvent.type)}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="font-serif font-bold text-3xl text-white mb-4">
                  {selectedEvent.title}
                </h3>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-300">
                      <Calendar className="w-5 h-5 mr-3 text-oxblood" />
                      <span>{new Date(selectedEvent.date).toLocaleDateString('es-CL')}</span>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Clock className="w-5 h-5 mr-3 text-oxblood" />
                      <span>{selectedEvent.time}</span>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-5 h-5 mr-3 text-oxblood" />
                      <div>
                        <p>{selectedEvent.venue}</p>
                        <p className="text-sm text-gray-400">{selectedEvent.address}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-300">
                      <Users className="w-5 h-5 mr-3 text-oxblood" />
                      <span>{selectedEvent.attending}/{selectedEvent.capacity} asistentes</span>
                    </div>
                    <div className="text-2xl font-serif font-bold text-oxblood">
                      {selectedEvent.price}
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-8 leading-relaxed">
                  {selectedEvent.description}
                </p>

                <div className="flex space-x-4">
                  <button className="bg-oxblood hover:bg-grunge-red text-white px-6 py-3 rounded-lg font-sans font-semibold transition-colors duration-300 flex items-center space-x-2 flex-1">
                    <ExternalLink className="w-5 h-5" />
                    <span>Comprar Entradas</span>
                  </button>
                  <button className="border border-oxblood text-oxblood hover:bg-oxblood hover:text-white px-6 py-3 rounded-lg font-sans transition-colors duration-300 flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Recordar</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LiveEvents;