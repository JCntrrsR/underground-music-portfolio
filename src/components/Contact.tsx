import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Youtube, Music, Send, Calendar, Users } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  type: 'collaboration' | 'booking' | 'general';
  subject: string;
  message: string;
  eventDate?: string;
  venue?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    type: 'general',
    subject: '',
    message: '',
    eventDate: '',
    venue: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        type: 'general',
        subject: '',
        message: '',
        eventDate: '',
        venue: ''
      });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contacto" className="py-20 bg-asphalt relative overflow-hidden">
      <div className="absolute inset-0 bg-grunge-texture opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Conecta con Nosotros
          </h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            ¿Listo para colaborar? Contáctanos para bookings, colaboraciones o simplemente para saludar
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Newsletter Subscription */}
            <div className="bg-carbon rounded-2xl p-8">
              <h3 className="font-serif font-bold text-2xl text-white mb-4">
                Únete a la Comunidad
              </h3>
              <p className="text-gray-300 mb-6">
                Recibe lanzamientos exclusivos, fechas de freestyle sessions y contenido behind-the-scenes.
              </p>
              
              <form className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-oxblood hover:bg-grunge-red text-white font-sans font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Suscribirse al Newsletter</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="bg-carbon rounded-2xl p-8">
              <h3 className="font-serif font-bold text-2xl text-white mb-6">
                Información de Contacto
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-oxblood rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-medium">ritmos@lacalle.cl</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-oxblood rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Teléfono</p>
                    <p className="text-white font-medium">+56 9 8765 4321</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-oxblood rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Estudio</p>
                    <p className="text-white font-medium">Santiago Centro, Chile</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-carbon rounded-2xl p-8">
              <h3 className="font-serif font-bold text-2xl text-white mb-6">
                Síguenos
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex items-center space-x-3 bg-asphalt hover:bg-street-gray p-4 rounded-lg transition-colors duration-300 group">
                  <Instagram className="w-6 h-6 text-oxblood group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <p className="text-white font-medium">Instagram</p>
                    <p className="text-gray-400 text-sm">@ritmosdlacalle</p>
                  </div>
                </a>
                
                <a href="#" className="flex items-center space-x-3 bg-asphalt hover:bg-street-gray p-4 rounded-lg transition-colors duration-300 group">
                  <Youtube className="w-6 h-6 text-oxblood group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <p className="text-white font-medium">YouTube</p>
                    <p className="text-gray-400 text-sm">Ritmos Calle</p>
                  </div>
                </a>
                
                <a href="#" className="flex items-center space-x-3 bg-asphalt hover:bg-street-gray p-4 rounded-lg transition-colors duration-300 group">
                  <Music className="w-6 h-6 text-oxblood group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <p className="text-white font-medium">Spotify</p>
                    <p className="text-gray-400 text-sm">Ritmos de la Calle</p>
                  </div>
                </a>
                
                <a href="#" className="flex items-center space-x-3 bg-asphalt hover:bg-street-gray p-4 rounded-lg transition-colors duration-300 group">
                  <Users className="w-6 h-6 text-oxblood group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <p className="text-white font-medium">Discord</p>
                    <p className="text-gray-400 text-sm">Únete al chat</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-carbon rounded-2xl p-8">
            <h3 className="font-serif font-bold text-2xl text-white mb-6">
              Envíanos un Mensaje
            </h3>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-serif font-bold text-xl text-white mb-2">¡Mensaje Enviado!</h4>
                <p className="text-gray-300">Te contactaremos pronto. ¡Gracias por escribirnos!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="Tu nombre"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Tipo de Consulta
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
                  >
                    <option value="general">Consulta General</option>
                    <option value="collaboration">Colaboración Musical</option>
                    <option value="booking">Booking para Eventos</option>
                  </select>
                </div>

                {formData.type === 'booking' && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Fecha del Evento
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white focus:border-oxblood focus:outline-none transition-colors duration-300"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Venue/Lugar
                      </label>
                      <input
                        type="text"
                        name="venue"
                        value={formData.venue}
                        onChange={handleInputChange}
                        className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                        placeholder="Nombre del lugar"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Asunto *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                    placeholder="Asunto de tu mensaje"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                    placeholder="Cuéntanos más detalles..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-oxblood hover:bg-grunge-red disabled:bg-gray-600 text-white font-sans font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Enviar Mensaje</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;