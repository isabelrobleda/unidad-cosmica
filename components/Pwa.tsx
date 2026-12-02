'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Registra el service worker (una vez, en toda la app). */
export function ServiceWorker() {
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}

export type Platform = 'ios' | 'android' | 'desktop';

export function usePlatform() {
  const [platform, setPlatform] = useState<Platform>('desktop');
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent;
    const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    setPlatform(/iPhone|iPad|iPod/.test(ua) || iPadOS ? 'ios' : /Android/.test(ua) ? 'android' : 'desktop');
    setInstalled(
      window.matchMedia('(display-mode: standalone)').matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true,
    );
  }, []);
  return { platform, installed };
}

/** Guarda el aviso nativo de instalación (Chrome/Edge/Android). */
export function useInstallPrompt() {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BIPEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);
  const install = async () => {
    if (!evt) return false;
    await evt.prompt();
    const { outcome } = await evt.userChoice;
    setEvt(null);
    return outcome === 'accepted';
  };
  return { canPrompt: !!evt, install };
}

const DISMISS_KEY = 'uc-install-dismissed';

/** Aviso discreto "Instala la app" dentro de la web (no aparece si ya está instalada). */
export function InstallBanner() {
  const { platform, installed } = usePlatform();
  const { canPrompt, install } = useInstallPrompt();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === '1';
    } catch {}
    setHidden(dismissed);
  }, []);

  if (installed || hidden) return null;
  if (platform === 'desktop' && !canPrompt) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {}
    setHidden(true);
  };

  return (
    <div className="fixed inset-x-3 bottom-20 z-40 flex items-center gap-3 rounded-2xl border border-lila/30 bg-cosmos-850/95 p-3 shadow-2xl backdrop-blur md:bottom-6 md:left-auto md:right-6 md:max-w-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Instala la app</p>
        <p className="text-xs text-white/60">Tenla en tu pantalla de inicio, como cualquier app.</p>
      </div>
      {canPrompt ? (
        <button onClick={install} className="btn-light shrink-0 px-4 py-1.5">Instalar</button>
      ) : (
        <Link href="/instalar" className="btn-light shrink-0 px-4 py-1.5">Cómo</Link>
      )}
      <button onClick={dismiss} aria-label="Cerrar" className="shrink-0 px-1 text-lg leading-none text-white/50 hover:text-white">×</button>
    </div>
  );
}
