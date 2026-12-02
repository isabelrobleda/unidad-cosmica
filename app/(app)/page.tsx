import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { SectionTitle, Tile } from '@/components/Tiles';
import { demoProgress } from '@/lib/catalog';

export default function Inicio() {
  return (
    <>
      <p className="hidden pt-6 font-serif text-lg italic text-white/60 md:block">No estás separado de la creación, eres uno con el cosmos.</p>
      {/* Hero: serie destacada */}
      <section className="hero-bg -mx-4 mt-0 flex items-center justify-between gap-6 px-6 py-8 md:mx-0 md:mt-4 md:rounded-2xl md:px-8 md:py-10">
        <div>
          <span className="inline-block rounded-md bg-oro px-2.5 py-1 text-sm font-bold uppercase tracking-wide text-cosmos-950">
            Nueva serie
          </span>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl">33 ejercicios para cambiar tu vida</h1>
          <p className="mt-2 text-white/80">Taller de 4 capítulos · 4 horas en total · 1 hora por capítulo</p>
          <div className="mt-5 flex gap-3">
            <Link href="/curso/33-ejercicios/1" className="btn-light">Ver ahora</Link>
            <button className="btn-ghost">+ Mi lista</button>
          </div>
        </div>
        <Link
          href="/curso/33-ejercicios/1"
          aria-label="Reproducir"
          className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#f4f1e8] text-lila-strong transition hover:scale-105 sm:flex"
        >
          <Icon name="play" className="h-9 w-9" />
        </Link>
      </section>

      <SectionTitle>Continúa donde te quedaste</SectionTitle>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {demoProgress.map((p, i) => (
          <Tile key={p.slug} href={`/curso/${p.slug}`} label={p.label} pct={p.pct} gradient={['violet', 'blue', 'teal', 'green'][i]} />
        ))}
      </div>

      <SectionTitle href="/escuela">Escuela</SectionTitle>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile href="/escuela#series" label="Clases en serie" icon="play" gradient="violet" />
        <Tile href="/escuela#formaciones" label="Formaciones" icon="cap" gradient="teal" />
        <Tile href="/escuela#retiros" label={<>UnidAmma<br />(retiro)</>} icon="home" gradient="amber" />
        <Tile href="/escuela#retiros" label={<>Viajes iniciáticos<br />(retiro)</>} icon="globe" gradient="rose" />
      </div>

      <div className="grid gap-x-6 md:grid-cols-2">
        <div>
          <SectionTitle href="/videos">Videos: meditaciones y más</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            <Tile href="/curso/meditacion-guiada" label="Meditación guiada" icon="cloud" gradient="blue" />
            <Tile href="/curso/respiraciones" label="Respiraciones" icon="wave" gradient="green" />
          </div>
        </div>
        <div>
          <SectionTitle href="/biblioteca">Biblioteca</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            <Tile href="/biblioteca" label="Libros y ensayos" icon="book" gradient="amber" />
            <Tile href="/biblioteca" label="Guías en PDF" icon="bulb" gradient="slate" />
          </div>
        </div>
      </div>
    </>
  );
}
