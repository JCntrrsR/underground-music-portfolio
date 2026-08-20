import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Collective from './components/Collective';
import LiveEvents from './components/LiveEvents';
import SocialFeed from './components/SocialFeed';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import ScrollToTop from './components/ScrollToTop';
import AuthModal from './components/auth/AuthModal';
import LiveChat from './components/chat/LiveChat';
import BeatMarketplace from './components/marketplace/BeatMarketplace';
import PWAInstallPrompt from './components/pwa/PWAInstallPrompt';
import CommentSystem from './components/comments/CommentSystem';
import useAuth from './hooks/useAuth';
import useAnalytics, { usePageTracking } from './hooks/useAnalytics';
import ArtistProfile from './components/artist/ArtistProfile';
import CollaborationHub from './components/collaboration/CollaborationHub';
import CommunityEvents from './components/events/CommunityEvents';
import MembershipTiers from './components/membership/MembershipTiers';
import RecommendationEngine from './components/recommendations/RecommendationEngine';
import GamificationSystem from './components/gamification/GamificationSystem';
import { trackPageView } from './utils/analytics';
import { updateMetaTags, generateStructuredData } from './utils/seo';
import './i18n';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  audioUrl: string;
  cover: string;
}

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showMarketplace, setShowMarketplace] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [currentPage, setCurrentPage] = useState<'home' | 'artist' | 'collaboration' | 'events' | 'membership' | 'recommendations' | 'gamification'>('home');

  const { t, i18n } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const { track } = useAnalytics();
  
  // Automatic page tracking
  usePageTracking();

  const tracks: Track[] = [
    {
      id: 1,
      title: "Calles de Santiago",
      artist: "MC Raíz",
      duration: "3:45",
      audioUrl: "#", // Would be actual audio URL
      cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      id: 2,
      title: "Bassline Underground",
      artist: "DJ Voltaje",
      duration: "4:12",
      audioUrl: "#",
      cover: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply theme color to meta tag
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', darkMode ? '#0f0f0f' : '#f5f5f5');
    }
  }, [darkMode]);

  useEffect(() => {
    // Track initial page view
    trackPageView('/');

    // Update SEO meta tags
    updateMetaTags({
      title: 'Ritmos de la Calle • Música Underground Chilena',
      description: 'Colectivo de música underground chilena. Beatmakers, MCs y productores. Conecta, escucha y colabora con la escena trap, rap y electrónica de Santiago.',
      keywords: 'música underground Chile, rap chileno, trap Santiago, beatmakers Chile, colectivo musical, música urbana, freestyle Santiago',
      ogTitle: 'Ritmos de la Calle • Música Underground Chilena',
      ogDescription: 'Beatmakers, MCs y productores — Conecta, escucha, colabora',
      twitterCard: 'summary_large_image'
    });

    // Generate structured data for the music group
    generateStructuredData('MusicGroup', {
      name: 'Ritmos de la Calle',
      genre: ['Hip Hop', 'Trap', 'Electronic', 'Underground'],
      description: 'Colectivo de música underground chilena con beatmakers, MCs y productores',
      url: window.location.origin,
      socialLinks: [
        'https://instagram.com/ritmosdlacalle',
        'https://youtube.com/ritmosdlacalle',
        'https://spotify.com/artist/ritmosdlacalle'
      ],
      location: 'Santiago, Chile'
    });
  }, []);

  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }

    // Handle system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleThemeChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem('theme-preference') === 'auto') {
        setDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
  }, []);
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('theme-preference', !darkMode ? 'dark' : 'light');
    track('theme_change', { theme: !darkMode ? 'dark' : 'light' });
  };

  const handleTrackChange = (track: Track) => {
    setCurrentTrack(track);
    track('track_change', { 
      trackId: track.id, 
      title: track.title, 
      artist: track.artist 
    });
  };

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setShowAuthModal(true);
    track('auth_modal_open', { mode });
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
    track('auth_modal_close');
  };

  const toggleChat = () => {
    setShowChat(!showChat);
    track('chat_toggle', { action: !showChat ? 'open' : 'close' });
  };

  const toggleMarketplace = () => {
    setShowMarketplace(!showMarketplace);
    track('marketplace_toggle', { action: !showMarketplace ? 'open' : 'close' });
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <Helmet>
        <html lang={i18n.language} />
        <title>{t('hero.title')} • {t('hero.subtitle')}</title>
        <meta name="description" content={t('hero.description')} />
        <meta name="theme-color" content={darkMode ? '#0f0f0f' : '#f5f5f5'} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Ritmos Calle" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </Helmet>
      
      <div className="bg-carbon text-white">
        {/* Navigation */}
        <Navigation 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          onAuthClick={openAuthModal}
          onChatClick={toggleChat}
          onMarketplaceClick={toggleMarketplace}
          user={user}
          onPageChange={setCurrentPage}
        />
        
        {/* Main Sections */}
        {currentPage === 'home' && (
          <main>
            <Hero />
            <Projects onTrackPlay={handleTrackChange} />
            <Collective />
            <LiveEvents />
            <SocialFeed />
            
            {/* Newsletter Section */}
            <section className="py-20 bg-gradient-to-r from-oxblood to-grunge-red">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Newsletter />
              </div>
            </section>
            
            <Contact />
          </main>
        )}
        
        {currentPage === 'artist' && <ArtistProfile />}
        {currentPage === 'collaboration' && <CollaborationHub />}
        {currentPage === 'events' && <CommunityEvents />}
        {currentPage === 'membership' && <MembershipTiers />}
        {currentPage === 'recommendations' && <RecommendationEngine />}
        {currentPage === 'gamification' && <GamificationSystem />}
        
        {/* Footer */}
        {currentPage === 'home' && <Footer />}
        
        {/* Audio Player */}
        <AudioPlayer 
          tracks={tracks} 
          currentTrack={currentTrack} 
          onTrackChange={handleTrackChange} 
        />
        
        {/* Scroll to Top */}
        <ScrollToTop />
        
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#2d2d2d',
              color: '#f5f5f5',
              border: '1px solid #8b0000'
            }
          }}
        />
        
        {/* Auth Modal */}
        <AuthModal
          isOpen={showAuthModal}
          onClose={closeAuthModal}
          initialMode={authModalMode}
        />
        
        {/* Live Chat */}
        <LiveChat
          isOpen={showChat}
          onClose={() => setShowChat(false)}
          collaborationMode={true}
        />
        
        {/* Beat Marketplace */}
        <BeatMarketplace
          isOpen={showMarketplace}
          onClose={() => setShowMarketplace(false)}
        />
        
        {/* PWA Install Prompt */}
        <PWAInstallPrompt
          onInstall={() => track('pwa_install')}
          onDismiss={() => track('pwa_install_dismiss')}
        />
      </div>
    </div>
  );
}

export default App;