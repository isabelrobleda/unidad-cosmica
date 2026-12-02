import { PageHeader, SectionTitle } from '@/components/Tiles';

const foros = [
  { title: 'Primera meditación', sub: 'Nuevas respuestas', color: '#5b45d6' },
  { title: 'Retiro UnidAmma', sub: 'Responde un maestro', color: '#1b7a6c' },
  { title: 'Respiración diaria', sub: 'Aprendices conversan', color: '#a83a6b' },
];

export default function Comunidad() {
  return (
    <>
      <PageHeader title="Comunidad" subtitle="Foros, clases en vivo y grupos con maestros, instructores y aprendices." />

      <div className="mt-6 flex gap-2 text-sm">
        <span className="rounded-full bg-lila px-4 py-1.5 font-medium text-cosmos-950">Foros</span>
        <span className="rounded-full bg-cosmos-800 px-4 py-1.5 text-white/80">En vivo</span>
        <span className="rounded-full bg-cosmos-800 px-4 py-1.5 text-white/80">Grupos</span>
      </div>

      <div className="mt-5 rounded-2xl bg-[linear-gradient(135deg,#1f6a78,#4b3fb5)] p-5 md:max-w-xl">
        <span className="rounded-md bg-oro px-2 py-0.5 text-xs font-bold uppercase text-cosmos-950">En vivo · Hoy 7:00 PM</span>
        <h3 className="mt-3 font-serif text-2xl">Clase abierta en vivo</h3>
        <p className="text-sm text-white/80">Maestros e instructores</p>
        <button className="btn-light mt-4">Unirme</button>
      </div>

      <SectionTitle>Foros de discusión</SectionTitle>
      <div className="space-y-2 md:max-w-xl">
        {foros.map((f) => (
          <div key={f.title} className="flex items-center gap-3 rounded-xl bg-cosmos-850 p-3">
            <span className="h-9 w-9 shrink-0 rounded-full" style={{ background: f.color }} />
            <div>
              <p className="font-semibold">{f.title}</p>
              <p className="text-sm text-white/60">{f.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-white/40">Placeholder: los foros y grupos se conectarán más adelante.</p>
    </>
  );
}
