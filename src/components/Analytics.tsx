import { useEffect } from 'react';
import { initAnalytics, trackPageView } from '@/lib/analytics';

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

export const Analytics = () => {
  useEffect(() => {
    if (!GA_ID) {
      return;
    }

    initAnalytics(GA_ID);
    trackPageView(GA_ID, `${window.location.pathname}${window.location.search}`);
  }, []);

  return null;
};
