'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';

const items = [
  { href: '/', label: 'Inicio', icon: 'home' },
  { href: '/escuela', label: 'Escuela', icon: 'cap' },
  { href: '/videos', label: 'Videos', icon: 'play' },
  { href: '/biblioteca', label: 'Biblioteca', icon: 'book' },
  { href: '/comunidad', label: 'Comunidad', icon: 'chat' },
];

const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path.startsWith(href));

export function TopNav({ initial }: { initial: string }) {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] border-b border-cosmos-line/60 bg-cosmos-900/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-5 w-5 rounded-full bg-lila" />
          <span className="font-serif text-xl">Unidad Cósmica</span>
        </Link>
        <nav className="hidden gap-6 text-[15px] md:flex">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={`py-1 transition ${
                isActive(path, i.href) ? 'border-b-2 border-white font-semibold text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <button className="text-white/70 hover:text-white" aria-label="Buscar">
            <Icon name="search" className="h-5 w-5" />
          </button>
          <Link
            href="/cuenta"
            aria-label="Mi cuenta"
            className="avatar-grad flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-cosmos-950"
          >
            {initial}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-cosmos-line/60 bg-cosmos-900/95 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          aria-label={i.label}
          className={`flex flex-col items-center gap-0.5 px-2 text-[10px] ${isActive(path, i.href) ? 'text-lila' : 'text-white/60'}`}
        >
          <Icon name={i.icon} className="h-5 w-5" />
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
