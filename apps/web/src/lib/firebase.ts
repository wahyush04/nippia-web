import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAnalytics, isSupported, logEvent, type Analytics } from 'firebase/analytics';

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyC1naBTsBOiiEhpnTC4hO8WDw4jkFSinYk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'nippia.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'nippia',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'nippia.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '694014085372',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:694014085372:web:6f25a3a2b4d82d49102f79',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-E4GJ75S5RN',
};

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

let analyticsPromise: Promise<Analytics | null> | null = null;
let cachedAnalytics: Analytics | null = null;

/**
 * Initializes Firebase Analytics only in supported browser environments.
 */
export function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  if (cachedAnalytics) {
    return Promise.resolve(cachedAnalytics);
  }
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => {
        if (!supported) return null;
        cachedAnalytics = getAnalytics(firebaseApp);
        return cachedAnalytics;
      })
      .catch(() => null);
  }
  return analyticsPromise;
}

/**
 * Logs an analytics event safely once Analytics is available.
 */
export async function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): Promise<void> {
  const analytics = await initFirebaseAnalytics();
  if (!analytics) return;
  try {
    logEvent(analytics, eventName, params);
  } catch {
    // Ignore blocked analytics calls in restricted browsers
  }
}

/**
 * Logs a page_view event for SPA navigation changes.
 */
export async function trackPageView(pathname: string, title?: string): Promise<void> {
  if (typeof window === 'undefined') return;
  await trackAnalyticsEvent('page_view', {
    page_path: pathname,
    page_location: window.location.href,
    page_title: title ?? document.title,
  });
}
