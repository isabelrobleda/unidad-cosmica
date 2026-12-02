import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/Tiles';
import { byKind } from '@/lib/catalog';

export default function Biblioteca() {
  return (
    <>
      <PageHeader title="Biblioteca" subtitle="Libros, ensayos, libretas y guías descargables." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {byKind('biblioteca').map((c) => (
          <div key={c.slug} className={`g-${c.gradient} flex min-h-[160px] flex-col justify-between rounded-2xl p-5`}>
            <Icon name={c.slug === 'guias-pdf' ? 'bulb' : 'book'} className="h-6 w-6" />
            <div>
              <h3 className="font-serif text-2xl">{c.title}</h3>
              <p className="mt-1 text-sm text-white/80">{c.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
