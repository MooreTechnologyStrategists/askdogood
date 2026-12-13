import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

interface GoogleAnalyticsProps {
  measurementId: string;
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ measurementId }) => {
  const [location] = useLocation();
  const [consent, setConsent] = useState(() => {
    try { return localStorage.getItem('adg-analytics') === 'yes'; }
    catch { return false; }
  });
  const enabled = consent && location !== '/my-toolkit';
  const changeConsent = (allow: boolean) => {
    try { localStorage.setItem('adg-analytics', allow ? 'yes' : 'no'); }
    catch { /* Session-only choice when storage is blocked. */ }
    setConsent(allow);
    if (!allow) window.location.reload();
  };

  useEffect(() => {
    Reflect.set(window, 'ga-disable-' + measurementId, !enabled);
    if (!enabled) return;
    if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
      console.warn('Google Analytics: No valid measurement ID provided');
      return;
    }

    if (!document.querySelector(`script[data-ga-id="${measurementId}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.dataset.gaId = measurementId;
      document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: any[]) => { window.dataLayer?.push(args); };

    // Configure GA4
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: window.location.origin + window.location.pathname,
    });
  }, [measurementId, enabled]);

  // Track page views on route change
  useEffect(() => {
    if (enabled && window.gtag && measurementId && measurementId !== 'G-XXXXXXXXXX') {
      window.gtag('event', 'page_view', {
        page_path: location,
        page_location: window.location.origin + window.location.pathname,
        page_title: document.title,
      });
    }
  }, [location, measurementId, enabled]);

  if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
    return null;
  }

  return (
    <label className="flex items-center justify-center gap-3 p-4 text-sm bg-white text-stone-800">
      <input type="checkbox" checked={consent} onChange={e => changeConsent(e.target.checked)} />
      Allow optional Google Analytics cookies to help improve AskDoGood
    </label>
  );
};

export default GoogleAnalytics;

// Utility function to track custom events
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, any>
) => {
  if (window.gtag) {
    window.gtag('event', eventName, eventParams);
    console.log('GA4 event:', eventName, eventParams);
  }
};

// Utility function to track affiliate link clicks
export const trackAffiliateClick = (productName: string, url: string) => {
  trackEvent('affiliate_click', {
    product_name: productName,
    destination_url: url,
    event_category: 'affiliate',
    event_label: productName,
  });
};

// Utility function to track conversions
export const trackConversion = (conversionType: string, value?: number) => {
  trackEvent('conversion', {
    conversion_type: conversionType,
    value: value,
    currency: 'USD',
  });
};
