import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from './Icon';
import { formatMinutes } from './Tiles';
import { getCourse } from '@/lib/catalog';

export function CourseView({ slug, lessonId }: { slug: string; lessonId?: string }) {
  const c = getCourse(slug);
  if (!c) notFound();
  const current = c.lessons.find((l) => l.id === lessonId) ?? c.lessons[0];
  const total = c.lessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <div className="grid gap-6 pt-6 lg:grid-cols-[1fr_340px]">
      <div>
        {/* Placeholder del reproductor de video */}
        <div className={`g-${c.gradient} relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl`}>
          {c.image && <span className="cover absolute inset-0 opacity-40" style={{ backgroundImage: `url("${c.image}")` }} />}
          <div className="relative text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f4f1e8] text-lila-strong">
              <Icon name="play" className="h-8 w-8" />
            </span>
            <p className="mt-4 text-sm text-white/80">Aquí irá el video{current ? ` · ${current.title}` : ''}</p>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs capitalize">{c.modality}</span>
        </div>

        <p className="mt-6 text-sm text-white/50">{c.category}</p>
        <h1 className="mt-1 font-serif text-3xl">{c.title}</h1>
        {current && <p className="mt-1 text-white/70">{current.title} · {formatMinutes(current.minutes)}</p>}
        <p className="mt-4 max-w-2xl text-white/70">{c.summary}</p>
        <p className="mt-2 text-sm text-white/50">Imparte: {c.instructor}</p>
      </div>

      <aside className="rounded-2xl border border-cosmos-line/60 bg-cosmos-900 p-4 lg:self-start">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-semibold">Contenido</h2>
          <span className="text-xs text-white/50">
            {c.lessons.length} capítulos · {formatMinutes(total)}
          </span>
        </div>
        {c.lessons.length === 0 ? (
          <p className="text-sm text-white/50">Muy pronto.</p>
        ) : (
          <ol className="space-y-1">
            {c.lessons.map((l, i) => {
              const active = current?.id === l.id;
              return (
                <li key={l.id}>
                  <Link
                    href={`/curso/${c.slug}/${l.id}`}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      active ? 'bg-lila/20 text-white' : 'text-white/75 hover:bg-cosmos-800'
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${active ? 'bg-lila text-cosmos-950' : 'bg-cosmos-800'}`}>
                      {active ? <Icon name="play" className="h-3 w-3" /> : i + 1}
                    </span>
                    <span className="flex-1">{l.title}</span>
                    <span className="text-xs text-white/40">{formatMinutes(l.minutes)}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </aside>
    </div>
  );
}
