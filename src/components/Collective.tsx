import React from 'react';
import { Instagram, Twitter, Music2, Headphones, Mic, Disc3 } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: string;
  social: {
    instagram?: string;
    twitter?: string;
  };
  specialty: string;
}

const Collective: React.FC = () => {
  const members: Member[] = [
    {
      id: 1,
      name: "MC Raíz",
      role: "Rapper / Letrista",
      bio: "Voz principal del colectivo, MC con más de 8 años en la escena underground chilena.",
      photo: "https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@mcraiz_oficial",
        twitter: "@mcraiz"
      },
      specialty: "Rap Consciente"
    },
    {
      id: 2,
      name: "DJ Voltaje",
      role: "DJ / Productor",
      bio: "Maestro de los beats electrónicos, fusiona sonidos urbanos con elementos experimentales.",
      photo: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@djvoltaje",
      },
      specialty: "Electrónica Urbana"
    },
    {
      id: 3,
      name: "Productor Kike",
      role: "Beatmaker / Ingeniero",
      bio: "Arquitecto sonoro del colectivo, especialista en crear atmósferas únicas.",
      photo: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@kike_beats"
      },
      specialty: "Hip-Hop Production"
    },
    {
      id: 4,
      name: "La Voz del Pueblo",
      role: "MC / Activista",
      bio: "Portavoz de la conciencia social, sus letras reflejan la realidad de la calle.",
      photo: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@lavozpueblo"
      },
      specialty: "Rap Social"
    },
    {
      id: 5,
      name: "Night Producer",
      role: "Productor / Sound Designer",
      bio: "Especialista en sonidos nocturnos y ambientes lo-fi que definen nuestro sound.",
      photo: "https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@nightproducer_cl"
      },
      specialty: "Lo-Fi / Ambient"
    },
    {
      id: 6,
      name: "Flow Master",
      role: "MC / Freestyler",
      bio: "Rey de las batallas de freestyle, improvisa con una fluidez incomparable.",
      photo: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=300",
      social: {
        instagram: "@flowmaster_stgo"
      },
      specialty: "Freestyle Battle"
    }
  ];

  const getRoleIcon = (role: string) => {
    if (role.includes('MC') || role.includes('Rapper')) return <Mic className="w-5 h-5" />;
    if (role.includes('DJ')) return <Disc3 className="w-5 h-5" />;
    if (role.includes('Productor')) return <Headphones className="w-5 h-5" />;
    return <Music2 className="w-5 h-5" />;
  };

  return (
    <section id="colectivo" className="py-20 bg-carbon relative overflow-hidden">
      <div className="absolute inset-0 bg-grunge-texture opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Nuestro Colectivo
          </h2>
          <div className="w-24 h-1 bg-oxblood mx-auto mb-6"></div>
          <p className="font-sans text-xl text-gray-300 max-w-3xl mx-auto">
            Artistas unidos por la pasión de crear música auténtica desde las calles de Santiago
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-asphalt rounded-2xl p-8 lg:p-12 mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-oxblood"></div>
          <div className="relative z-10">
            <h3 className="font-serif font-bold text-2xl lg:text-3xl text-white mb-6">
              Nuestra Historia
            </h3>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  <strong className="text-oxblood">Ritmos de la Calle</strong> nació en 2020 en los estudios underground de Santiago, 
                  cuando un grupo de productores y MCs decidió unir fuerzas para crear algo diferente en la escena chilena.
                </p>
                <p>
                  Nuestra filosofía es simple: <em>autenticidad por encima de todo</em>. No seguimos tendencias, 
                  las creamos desde las experiencias reales de nuestro barrio y nuestra gente.
                </p>
                <p>
                  Desde beats experimentales hasta rap consciente, cada integrante aporta su visión única 
                  para construir el sonido que nos representa: <strong>crudo, real, poderoso</strong>.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
                <div className="bg-carbon p-4 rounded-lg text-center">
                  <div className="font-serif font-bold text-2xl text-oxblood">4+</div>
                  <div className="font-sans text-sm text-gray-400 uppercase">Años Activos</div>
                </div>
                <div className="bg-carbon p-4 rounded-lg text-center">
                  <div className="font-serif font-bold text-2xl text-oxblood">15+</div>
                  <div className="font-sans text-sm text-gray-400 uppercase">Lanzamientos</div>
                </div>
                <div className="bg-carbon p-4 rounded-lg text-center">
                  <div className="font-serif font-bold text-2xl text-oxblood">50+</div>
                  <div className="font-sans text-sm text-gray-400 uppercase">Shows</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {members.map((member) => (
            <div 
              key={member.id}
              className="group bg-asphalt rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >.
              {/* Polaroid Style Photo */}
              <div className="relative p-4">
                <div className="bg-dirty-white p-3 rounded-lg transform rotate-1 group-hover:rotate-0 transition-transform duration-300">
                  <img 
                    src={member.photo} 
                    alt={member.name}
                    className="w-full h-48 object-cover rounded"
                  />
                  <div className="mt-2 text-center">
                    <div className="font-serif text-carbon text-sm">{member.name}</div>
                  </div>
                </div>
                {/* Tape effect */}
                <div className="absolute top-2 right-2 w-8 h-4 bg-gray-400 opacity-70 transform rotate-45"></div>
              </div>

              <div className="p-6 pt-2">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="text-oxblood">
                    {getRoleIcon(member.role)}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-white">
                    {member.name}
                  </h3>
                </div>
                
                <p className="font-sans text-oxblood font-medium mb-1">{member.role}</p>
                <p className="text-sm text-gray-400 mb-1">{member.specialty}</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex space-x-3">
                  {member.social.instagram && (
                    <a 
                      href="#" 
                      className="text-gray-500 hover:text-oxblood transition-colors duration-300"
                      aria-label={`Instagram de ${member.name}`}
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a 
                      href="#" 
                      className="text-gray-500 hover:text-oxblood transition-colors duration-300"
                      aria-label={`Twitter de ${member.name}`}
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="mt-16 text-center">
          <h3 className="font-serif font-bold text-3xl text-white mb-8">Nuestros Valores</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-oxblood rounded-full flex items-center justify-center mx-auto">
                <Music2 className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif font-bold text-xl text-white">Autenticidad</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Creamos música real, sin filtros, que refleje nuestras experiencias y las de nuestra comunidad.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-oxblood rounded-full flex items-center justify-center mx-auto">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif font-bold text-xl text-white">Innovación</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Experimentamos constantemente con nuevos sonidos y técnicas para evolucionar nuestro arte.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-oxblood rounded-full flex items-center justify-center mx-auto">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif font-bold text-xl text-white">Comunidad</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Creemos en el poder de la música para unir personas y crear cambios positivos en el barrio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collective;