// Google Analytics and Facebook Pixel integration
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}

export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }

  // Facebook Pixel
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, parameters);
  }

  // Console log for development
  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics Event:', eventName, parameters);
  }
};

export const trackPageView = (pagePath: string) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: pagePath,
    });
  }

  // Facebook Pixel
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView');
  }
};

export const trackNewsletterSignup = (email: string) => {
  trackEvent('newsletter_signup', {
    email_domain: email.split('@')[1],
    timestamp: new Date().toISOString()
  });
};

export const trackMusicPlay = (trackTitle: string, artist: string) => {
  trackEvent('music_play', {
    track_title: trackTitle,
    artist: artist,
    timestamp: new Date().toISOString()
  });
};

export const trackEventBooking = (eventTitle: string) => {
  trackEvent('event_booking_interest', {
    event_title: eventTitle,
    timestamp: new Date().toISOString()
  });
};

export const trackSocialClick = (platform: string, action: string) => {
  trackEvent('social_interaction', {
    platform: platform,
    action: action,
    timestamp: new Date().toISOString()
  });
};