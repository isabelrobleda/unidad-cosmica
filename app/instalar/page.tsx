'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePlatform, useInstallPrompt, type Platform } from '@/components/Pwa';

const tabs: { id: Platform; label: string }[] = [
  { id: 'ios', label: 'iPhone / iPad' },
  { id: 'android', label: 'Android' },
  { id: 'desktop', label: 'Computadora' },
];

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" className="inline h-4 w-4 align-[-2px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 3v12M8 7l4-4 4 4" />
    <path d="M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1" />
  </svg>
);

const getSteps = (host: string): Record<Platform, React.ReactNode[]> => ({
  ios: [
    <>Abre <b>{host}</b> en <b>Safari</b>.</>,
    <>Toca el botón <b>Compartir</b> <ShareIcon /> (abajo, o en el menú <b>···</b> junto a la dirección).</>,
    <>Desliza hacia abajo y toca <b>Agregar a pantalla de inicio</b>.</>,
    <>Deja activado <b>Abrir como app web</b> y toca <b>Agregar</b>.</>,
    <>Listo: abre Unidad Cósmica desde su ícono en tu pantalla de inicio.</>,
  ],
  android: [
    <>Abre <b>{host}</b> en <b>Chrome</b>.</>,
    <>Toca <b>Instalar</b> en el aviso que aparece, o el botón de abajo.</>,
    <>Si no aparece: menú <b>⋮</b> → <b>Agregar a pantalla principal</b> → <b>Instalar</b>.</>,
    <>Listo: la app queda con tu demás apps.</>,
  ],
  desktop: [
    <>Abre la app en <b>Chrome</b> o <b>Edge</b>.</>,
    <>Haz clic en el ícono de instalar al final de la barra de direcciones, o usa el botón de abajo.</>,
    <>En Mac con Safari: menú <b>Archivo</b> → <b>Agregar al Dock</b>.</>,
  ],
});

export default function Instalar() {
  const { platform, installed } = usePlatform();
  const { canPrompt, install } = useInstallPrompt();
  const [tab, setTab] = useState<Platform>('ios');
  const [host, setHost] = useState('esta página');
  useEffect(() => setTab(platform), [platform]);
  useEffect(() => setHost(window.location.host), []);
  const steps = getSteps(host);

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#2a2160_0%,#13121f_60%)] px-4 py-10">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" className="mx-auto h-20 w-20 rounded-3xl shadow-[0_0_40px_#7c6cf066]" />
          <h1 className="mt-5 font-serif text-3xl">Instala Unidad Cósmica</h1>
          <p className="mt-2 text-sm text-white/60">
            Tenla en tu celular, tablet o computadora como una app más. Sin tiendas, sin descargas pesadas.
          </p>
        </div>

        {installed ? (
          <p className="mt-8 rounded-xl bg-emerald-500/15 p-4 text-center text-sm text-emerald-200">
            Ya tienes la app instalada.
          </p>
        ) : (
          <>
            <div className="mt-8 flex rounded-full bg-cosmos-900 p-1 text-sm">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex-1 rounded-full py-2 font-medium transition ${tab === t.id ? 'bg-lila text-cosmos-950' : 'text-white/70 hover:text-white'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <ol className="mt-5 space-y-3">
              {steps[tab].map((s, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-cosmos-line/60 bg-cosmos-900/70 p-4 text-sm leading-relaxed">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lila/20 text-xs font-semibold text-lila">{i + 1}</span>
                  <span className="text-white/85">{s}</span>
                </li>
              ))}
            </ol>

            {tab === 'ios' && platform === 'ios' && (
              <p className="mt-4 text-center text-xs text-white/50">
                En iPhone hay que hacerlo desde el menú Compartir: Apple no permite un botón de instalar directo.
              </p>
            )}
            {canPrompt && tab !== 'ios' && (
              <button onClick={install} className="btn-light mt-6 w-full py-3">Instalar ahora</button>
            )}
          </>
        )}

        <p className="mt-8 text-center text-sm">
          <Link href="/" className="text-white/60 hover:text-white">Ir a la app →</Link>
        </p>
      </div>
    </main>
  );
}
