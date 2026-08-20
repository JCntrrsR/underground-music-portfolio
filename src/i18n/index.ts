import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  es: {
    translation: {
      // Navigation
      nav: {
        home: 'Inicio',
        projects: 'Proyectos',
        collective: 'Colectivo',
        events: 'Eventos',
        contact: 'Contacto',
        marketplace: 'Marketplace',
      },
      
      // Hero Section
      hero: {
        title: 'Ritmos de la Calle',
        subtitle: 'Música Underground Chilena',
        description: 'Beatmakers, MCs y productores — Conecta, escucha, colabora',
        cta: {
          listen: 'Escucha el último single',
          join: 'Únete a la comunidad',
        },
        stats: {
          releases: 'Lanzamientos',
          artists: 'Artistas',
          followers: 'Seguidores',
        },
      },
      
      // Projects Section
      projects: {
        title: 'Nuestra Discografía',
        subtitle: 'Desde trap hasta electrónica experimental, cada lanzamiento cuenta una historia de la calle',
        filters: {
          all: 'Todos',
          rap: 'Rap',
          trap: 'Trap',
          electronic: 'Electrónica',
        },
        actions: {
          play: 'Reproducir',
          share: 'Compartir',
          download: 'Descargar',
          viewMore: 'Ver más proyectos',
        },
        featured: 'Destacado',
        plays: 'reproducciones',
      },
      
      // Collective Section
      collective: {
        title: 'Nuestro Colectivo',
        subtitle: 'Artistas unidos por la pasión de crear música auténtica desde las calles de Santiago',
        story: {
          title: 'Nuestra Historia',
          content: {
            p1: 'Ritmos de la Calle nació en 2020 en los estudios underground de Santiago, cuando un grupo de productores y MCs decidió unir fuerzas para crear algo diferente en la escena chilena.',
            p2: 'Nuestra filosofía es simple: autenticidad por encima de todo. No seguimos tendencias, las creamos desde las experiencias reales de nuestro barrio y nuestra gente.',
            p3: 'Desde beats experimentales hasta rap consciente, cada integrante aporta su visión única para construir el sonido que nos representa: crudo, real, poderoso.',
          },
        },
        values: {
          title: 'Nuestros Valores',
          authenticity: {
            title: 'Autenticidad',
            description: 'Creamos música real, sin filtros, que refleje nuestras experiencias y las de nuestra comunidad.',
          },
          innovation: {
            title: 'Innovación',
            description: 'Experimentamos constantemente con nuevos sonidos y técnicas para evolucionar nuestro arte.',
          },
          community: {
            title: 'Comunidad',
            description: 'Creemos en el poder de la música para unir personas y crear cambios positivos en el barrio.',
          },
        },
      },
      
      // Events Section
      events: {
        title: 'Eventos en Vivo',
        subtitle: 'Únete a nuestras presentaciones, battles de freestyle y workshops exclusivos',
        filters: {
          upcoming: 'Próximos',
          all: 'Todos',
          past: 'Pasados',
        },
        types: {
          concert: 'Concierto',
          freestyle: 'Freestyle',
          workshop: 'Workshop',
          collaboration: 'Colaboración',
        },
        actions: {
          viewMore: 'Ver más',
          buyTickets: 'Comprar Entradas',
          remind: 'Recordar',
        },
        attendance: 'Asistencia',
        free: 'Entrada libre',
      },
      
      // Contact Section
      contact: {
        title: 'Conecta con Nosotros',
        subtitle: '¿Listo para colaborar? Contáctanos para bookings, colaboraciones o simplemente para saludar',
        form: {
          name: 'Nombre',
          email: 'Email',
          type: 'Tipo de Consulta',
          subject: 'Asunto',
          message: 'Mensaje',
          eventDate: 'Fecha del Evento',
          venue: 'Venue/Lugar',
          types: {
            general: 'Consulta General',
            collaboration: 'Colaboración Musical',
            booking: 'Booking para Eventos',
          },
          placeholders: {
            name: 'Tu nombre',
            email: 'tu@email.com',
            subject: 'Asunto de tu mensaje',
            message: 'Cuéntanos más detalles...',
            venue: 'Nombre del lugar',
          },
          submit: 'Enviar Mensaje',
          success: {
            title: '¡Mensaje Enviado!',
            description: 'Te contactaremos pronto. ¡Gracias por escribirnos!',
          },
        },
        newsletter: {
          title: 'Únete a la Comunidad',
          description: 'Recibe lanzamientos exclusivos, fechas de freestyle sessions y contenido behind-the-scenes.',
          subscribe: 'Suscribirse al Newsletter',
        },
        info: {
          title: 'Información de Contacto',
          email: 'Email',
          phone: 'Teléfono',
          studio: 'Estudio',
        },
        social: {
          title: 'Síguenos',
          follow: 'Síguenos en Redes Sociales',
          description: 'No te pierdas ninguna novedad, lanzamiento o evento en vivo',
        },
      },
      
      // Auth
      auth: {
        login: {
          title: 'Iniciar Sesión',
          email: 'Email',
          password: 'Contraseña',
          submit: 'Iniciar Sesión',
          forgotPassword: '¿Olvidaste tu contraseña?',
          noAccount: '¿No tienes cuenta?',
          signUp: 'Regístrate aquí',
          welcome: '¡Bienvenido de vuelta!',
        },
        register: {
          title: 'Crear Cuenta',
          username: 'Nombre de Usuario',
          displayName: 'Nombre Artístico',
          confirmPassword: 'Confirmar Contraseña',
          submit: 'Crear Cuenta',
          hasAccount: '¿Ya tienes cuenta?',
          signIn: 'Inicia sesión',
          success: '¡Cuenta creada exitosamente!',
        },
        forgot: {
          title: 'Recuperar Contraseña',
          submit: 'Enviar Email',
          remembered: '¿Recordaste tu contraseña?',
          success: 'Revisa tu email para restablecer tu contraseña',
        },
        errors: {
          loginFailed: 'Error al iniciar sesión',
          registerFailed: 'Error al crear cuenta',
          passwordMismatch: 'Las contraseñas no coinciden',
          emailFailed: 'Error al enviar email',
          loginRequired: 'Debes iniciar sesión',
        },
      },
      
      // Common
      common: {
        loading: 'Cargando...',
        error: 'Error',
        success: 'Éxito',
        cancel: 'Cancelar',
        save: 'Guardar',
        delete: 'Eliminar',
        edit: 'Editar',
        close: 'Cerrar',
        back: 'Volver',
        next: 'Siguiente',
        previous: 'Anterior',
        search: 'Buscar',
        filter: 'Filtrar',
        sort: 'Ordenar',
        share: 'Compartir',
        like: 'Me gusta',
        comment: 'Comentar',
        reply: 'Responder',
        send: 'Enviar',
        upload: 'Subir',
        download: 'Descargar',
        play: 'Reproducir',
        pause: 'Pausar',
        stop: 'Detener',
        volume: 'Volumen',
        mute: 'Silenciar',
        unmute: 'Activar sonido',
        fullscreen: 'Pantalla completa',
        minimize: 'Minimizar',
        maximize: 'Maximizar',
      },
      
      // Footer
      footer: {
        description: 'Colectivo de música underground chilena. Creando beats auténticos y conectando con la escena urbana desde Santiago para el mundo.',
        quickLinks: 'Enlaces Rápidos',
        listenOn: 'Escúchanos',
        madeWith: 'Hecho con',
        location: 'en Santiago, Chile',
        rights: 'Todos los derechos reservados.',
      },
    },
  },
  en: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        projects: 'Projects',
        collective: 'Collective',
        events: 'Events',
        contact: 'Contact',
        marketplace: 'Marketplace',
      },
      
      // Hero Section
      hero: {
        title: 'Street Rhythms',
        subtitle: 'Chilean Underground Music',
        description: 'Beatmakers, MCs and producers — Connect, listen, collaborate',
        cta: {
          listen: 'Listen to latest single',
          join: 'Join the community',
        },
        stats: {
          releases: 'Releases',
          artists: 'Artists',
          followers: 'Followers',
        },
      },
      
      // Projects Section
      projects: {
        title: 'Our Discography',
        subtitle: 'From trap to experimental electronic, each release tells a street story',
        filters: {
          all: 'All',
          rap: 'Rap',
          trap: 'Trap',
          electronic: 'Electronic',
        },
        actions: {
          play: 'Play',
          share: 'Share',
          download: 'Download',
          viewMore: 'View more projects',
        },
        featured: 'Featured',
        plays: 'plays',
      },
      
      // Collective Section
      collective: {
        title: 'Our Collective',
        subtitle: 'Artists united by the passion to create authentic music from the streets of Santiago',
        story: {
          title: 'Our Story',
          content: {
            p1: 'Street Rhythms was born in 2020 in Santiago\'s underground studios, when a group of producers and MCs decided to join forces to create something different in the Chilean scene.',
            p2: 'Our philosophy is simple: authenticity above all. We don\'t follow trends, we create them from the real experiences of our neighborhood and our people.',
            p3: 'From experimental beats to conscious rap, each member contributes their unique vision to build the sound that represents us: raw, real, powerful.',
          },
        },
        values: {
          title: 'Our Values',
          authenticity: {
            title: 'Authenticity',
            description: 'We create real music, unfiltered, that reflects our experiences and those of our community.',
          },
          innovation: {
            title: 'Innovation',
            description: 'We constantly experiment with new sounds and techniques to evolve our art.',
          },
          community: {
            title: 'Community',
            description: 'We believe in the power of music to unite people and create positive changes in the neighborhood.',
          },
        },
      },
      
      // Events Section
      events: {
        title: 'Live Events',
        subtitle: 'Join our performances, freestyle battles and exclusive workshops',
        filters: {
          upcoming: 'Upcoming',
          all: 'All',
          past: 'Past',
        },
        types: {
          concert: 'Concert',
          freestyle: 'Freestyle',
          workshop: 'Workshop',
          collaboration: 'Collaboration',
        },
        actions: {
          viewMore: 'View more',
          buyTickets: 'Buy Tickets',
          remind: 'Remind',
        },
        attendance: 'Attendance',
        free: 'Free entry',
      },
      
      // Contact Section
      contact: {
        title: 'Connect with Us',
        subtitle: 'Ready to collaborate? Contact us for bookings, collaborations or just to say hello',
        form: {
          name: 'Name',
          email: 'Email',
          type: 'Inquiry Type',
          subject: 'Subject',
          message: 'Message',
          eventDate: 'Event Date',
          venue: 'Venue/Location',
          types: {
            general: 'General Inquiry',
            collaboration: 'Musical Collaboration',
            booking: 'Event Booking',
          },
          placeholders: {
            name: 'Your name',
            email: 'your@email.com',
            subject: 'Subject of your message',
            message: 'Tell us more details...',
            venue: 'Venue name',
          },
          submit: 'Send Message',
          success: {
            title: 'Message Sent!',
            description: 'We\'ll contact you soon. Thanks for writing to us!',
          },
        },
        newsletter: {
          title: 'Join the Community',
          description: 'Receive exclusive releases, freestyle session dates and behind-the-scenes content.',
          subscribe: 'Subscribe to Newsletter',
        },
        info: {
          title: 'Contact Information',
          email: 'Email',
          phone: 'Phone',
          studio: 'Studio',
        },
        social: {
          title: 'Follow Us',
          follow: 'Follow us on Social Media',
          description: 'Don\'t miss any news, releases or live events',
        },
      },
      
      // Auth
      auth: {
        login: {
          title: 'Sign In',
          email: 'Email',
          password: 'Password',
          submit: 'Sign In',
          forgotPassword: 'Forgot your password?',
          noAccount: 'Don\'t have an account?',
          signUp: 'Sign up here',
          welcome: 'Welcome back!',
        },
        register: {
          title: 'Create Account',
          username: 'Username',
          displayName: 'Artist Name',
          confirmPassword: 'Confirm Password',
          submit: 'Create Account',
          hasAccount: 'Already have an account?',
          signIn: 'Sign in',
          success: 'Account created successfully!',
        },
        forgot: {
          title: 'Reset Password',
          submit: 'Send Email',
          remembered: 'Remembered your password?',
          success: 'Check your email to reset your password',
        },
        errors: {
          loginFailed: 'Login failed',
          registerFailed: 'Registration failed',
          passwordMismatch: 'Passwords don\'t match',
          emailFailed: 'Failed to send email',
          loginRequired: 'You must sign in',
        },
      },
      
      // Common
      common: {
        loading: 'Loading...',
        error: 'Error',
        success: 'Success',
        cancel: 'Cancel',
        save: 'Save',
        delete: 'Delete',
        edit: 'Edit',
        close: 'Close',
        back: 'Back',
        next: 'Next',
        previous: 'Previous',
        search: 'Search',
        filter: 'Filter',
        sort: 'Sort',
        share: 'Share',
        like: 'Like',
        comment: 'Comment',
        reply: 'Reply',
        send: 'Send',
        upload: 'Upload',
        download: 'Download',
        play: 'Play',
        pause: 'Pause',
        stop: 'Stop',
        volume: 'Volume',
        mute: 'Mute',
        unmute: 'Unmute',
        fullscreen: 'Fullscreen',
        minimize: 'Minimize',
        maximize: 'Maximize',
      },
      
      // Footer
      footer: {
        description: 'Chilean underground music collective. Creating authentic beats and connecting with the urban scene from Santiago to the world.',
        quickLinks: 'Quick Links',
        listenOn: 'Listen On',
        madeWith: 'Made with',
        location: 'in Santiago, Chile',
        rights: 'All rights reserved.',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;