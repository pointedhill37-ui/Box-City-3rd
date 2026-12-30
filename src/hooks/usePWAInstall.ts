import { useCallback, useEffect, useState } from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __boxCityDeferredInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() =>
      typeof window !== 'undefined'
        ? window.__boxCityDeferredInstallPrompt ?? null
        : null
    );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isInsecureHttp, setIsInsecureHttp] = useState(false);

  useEffect(() => {
    const checkStandalone = () => {
      const standaloneMedia =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches;
      const iosStandalone =
        (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
      return standaloneMedia || iosStandalone;
    };

    setIsInstalled(checkStandalone());

    const ua = window.navigator.userAgent;
    const uaLower = ua.toLowerCase();
    const isIOSDevice =
      /iphone|ipad|ipod/.test(uaLower) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);
    setIsAndroid(/android/.test(uaLower));
    setIsInAppBrowser(
      /FBAN|FBAV|FB_IAB|Instagram|TikTok|BytedanceWebview|Musical_ly|Snapchat|Line\/|; wv\)/i.test(
        ua
      )
    );

    const host = window.location.hostname.toLowerCase();
    setIsInsecureHttp(
      window.location.protocol === 'http:' &&
        host !== 'localhost' &&
        host !== '127.0.0.1'
    );

    try {
      setIsInIframe(window.self !== window.top);
    } catch {
      setIsInIframe(true);
    }

    const syncFromWindow = () => {
      setDeferredPrompt(window.__boxCityDeferredInstallPrompt ?? null);
      setIsInstalled(checkStandalone());
    };
    syncFromWindow();

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__boxCityDeferredInstallPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
      window.dispatchEvent(new Event('boxcity:pwa-state'));
    };

    const handleAppInstalled = () => {
      window.__boxCityDeferredInstallPrompt = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
      window.dispatchEvent(new Event('boxcity:pwa-state'));
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('boxcity:pwa-state', syncFromWindow);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('boxcity:pwa-state', syncFromWindow);
    };
  }, []);

  const install = useCallback(async (): Promise<boolean> => {
    const activePrompt =
      deferredPrompt ?? window.__boxCityDeferredInstallPrompt ?? null;
    if (!activePrompt) return false;
    try {
      await activePrompt.prompt();
      const { outcome } = await activePrompt.userChoice;
      window.__boxCityDeferredInstallPrompt = null;
      setDeferredPrompt(null);
      window.dispatchEvent(new Event('boxcity:pwa-state'));
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [deferredPrompt]);

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    isInAppBrowser,
    isInsecureHttp,
    install,
  };
}
