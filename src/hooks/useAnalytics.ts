import { useEffect } from 'react';
import { trackEvent, trackPageView } from '../utils/analytics';

export const useAnalytics = () => {
  const track = (eventName: string, properties?: Record<string, any>) => {
    trackEvent(eventName, properties);
  };

  const trackPage = (pagePath: string) => {
    trackPageView(pagePath);
  };

  const trackUserInteraction = (element: string, action: string, value?: string) => {
    track('user_interaction', {
      element,
      action,
      value,
      timestamp: new Date().toISOString(),
    });
  };

  const trackConversion = (type: string, value?: number) => {
    track('conversion', {
      type,
      value,
      timestamp: new Date().toISOString(),
    });
  };

  const trackError = (error: string, context?: string) => {
    track('error', {
      error,
      context,
      timestamp: new Date().toISOString(),
    });
  };

  const trackPerformance = (metric: string, value: number) => {
    track('performance', {
      metric,
      value,
      timestamp: new Date().toISOString(),
    });
  };

  return {
    track,
    trackPage,
    trackUserInteraction,
    trackConversion,
    trackError,
    trackPerformance,
  };
};

// Hook for automatic page tracking
export const usePageTracking = () => {
  const { trackPage } = useAnalytics();

  useEffect(() => {
    trackPage(window.location.pathname);
  }, [trackPage]);
};

export default useAnalytics;