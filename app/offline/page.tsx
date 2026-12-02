export const dynamic = 'force-static';

export default function Offline() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 h-12 w-12 rounded-full bg-lila shadow-[0_0_40px_#7c6cf0]" />
      <h1 className="font-serif text-3xl">Sin conexión</h1>
      <p className="mt-3 max-w-sm text-white/60">
        No hay internet en este momento. Cuando vuelvas a conectarte, la app seguirá donde te quedaste.
      </p>
    </main>
  );
}
