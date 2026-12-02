import Link from 'next/link';
import { Icon } from './Icon';
import type { Course } from '@/lib/catalog';

export function SectionTitle({ children, href }: { children: React.ReactNode; href?: string }) {
  return (
    <div className="mb-3 mt-8 flex items-baseline justify-between">
      <h2 className="text-lg font-semibold">{children}</h2>
      {href && (
        <Link href={href} className="text-sm text-white/60 hover:text-white">
          Ver todo
        </Link>
      )}
    </div>
  );
}

export function Tile({
  href, label, gradient, icon, pct,
}: { href: string; label: React.ReactNode; gradient: string; icon?: string; pct?: number }) {
  return (
    <Link href={href} className={`tile g-${gradient} ${icon ? 'min-h-[84px]' : ''}`}>
      {icon && <Icon name={icon} className="absolute left-3 top-3 h-4 w-4 opacity-90" />}
      <span className="leading-tight">{label}</span>
      {pct !== undefined && (
        <span className="mt-3 block h-1 w-full rounded-full bg-black/40">
          <span className="block h-1 rounded-full bg-oro" style={{ width: `${pct}%` }} />
        </span>
      )}
    </Link>
  );
}

export function CourseCard({ c }: { c: Course }) {
  const total = c.lessons.reduce((s, l) => s + l.minutes, 0);
  return (
    <Link href={`/curso/${c.slug}`} className="group overflow-hidden rounded-xl border border-cosmos-line/60 bg-cosmos-900 transition hover:border-lila/60">
      <div className={`g-${c.gradient} relative flex aspect-video items-center justify-center`}>
        {c.image && <span className="cover absolute inset-0" style={{ backgroundImage: `url("${c.image}")` }} />}
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm text-white transition group-hover:scale-110 group-hover:bg-white/25">
          <Icon name="play" className="h-5 w-5" />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[11px] capitalize">{c.modality}</span>
      </div>
      <div className="p-4">
        <p className="text-xs text-white/50">{c.category}</p>
        <h3 className="mt-1 font-semibold">{c.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/60">{c.summary}</p>
        {c.lessons.length > 0 && (
          <p className="mt-3 text-xs text-white/50">
            {c.lessons.length} capítulos · {formatMinutes(total)}
          </p>
        )}
      </div>
    </Link>
  );
}

export function formatMinutes(m: number) {
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (!h) return `${r} min`;
  return r ? `${h} h ${r} min` : `${h} ${h === 1 ? 'hora' : 'horas'}`;
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="pt-8">
      <h1 className="font-serif text-3xl md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-white/60">{subtitle}</p>}
    </div>
  );
}
