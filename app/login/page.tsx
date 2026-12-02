'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'entrar' | 'registro' | 'recuperar';

const configured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/';

  const [mode, setMode] = useState<Mode>('entrar');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    params.get('error') === 'enlace' ? 'El enlace no es válido o ya expiró.' : null,
  );
  const [notice, setNotice] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (!configured) {
      setError('Supabase aún no está conectado. Falta configurar las variables de entorno.');
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

    try {
      if (mode === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next);
        router.refresh();
      } else if (mode === 'registro') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name }, emailRedirectTo: redirectTo },
        });
        if (error) throw error;
        if (data.session) {
          router.replace(next);
          router.refresh();
        } else {
          setNotice('Te enviamos un correo para confirmar tu cuenta. Revisa tu bandeja de entrada.');
        }
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/callback?next=/cuenta`,
        });
        if (error) throw error;
        setNotice('Si el correo existe, recibirás un enlace para restablecer tu contraseña.');
      }
    } catch (err: unknown) {
      setError(traducir(err instanceof Error ? err.message : String(err)));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 h-10 w-10 rounded-full bg-lila" />
        <h1 className="font-serif text-3xl">Unidad Cósmica</h1>
        <p className="mt-2 text-sm text-white/60">
          No estás separado de la creación, eres uno con el cosmos.
        </p>
      </div>

      {mode !== 'recuperar' && (
        <div className="mb-6 flex rounded-full bg-cosmos-900 p-1 text-sm">
          {(['entrar', 'registro'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => { setMode(m); setError(null); setNotice(null); }}
              className={`flex-1 rounded-full py-2 font-medium transition ${
                mode === m ? 'bg-lila text-cosmos-950' : 'text-white/70 hover:text-white'
              }`}
            >
              {m === 'entrar' ? 'Iniciar sesión' : 'Crear cuenta'}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-cosmos-line bg-cosmos-900/60 p-6">
        {mode === 'recuperar' && (
          <p className="text-sm text-white/70">Escribe tu correo y te enviaremos un enlace para restablecer tu contraseña.</p>
        )}
        {mode === 'registro' && (
          <label className="block">
            <span className="mb-1 block text-xs text-white/60">Nombre</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-xs text-white/60">Correo electrónico</span>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        {mode !== 'recuperar' && (
          <label className="block">
            <span className="mb-1 block text-xs text-white/60">Contraseña</span>
            <input
              className="input"
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={mode === 'entrar' ? 'current-password' : 'new-password'}
            />
          </label>
        )}

        {error && <p className="rounded-lg bg-rose-500/15 px-3 py-2 text-sm text-rose-200">{error}</p>}
        {notice && <p className="rounded-lg bg-emerald-500/15 px-3 py-2 text-sm text-emerald-200">{notice}</p>}

        <button type="submit" disabled={loading} className="btn-light w-full py-2.5 disabled:opacity-60">
          {loading ? 'Un momento…' : mode === 'entrar' ? 'Entrar' : mode === 'registro' ? 'Crear mi cuenta' : 'Enviar enlace'}
        </button>

        <div className="pt-1 text-center text-xs text-white/60">
          {mode === 'entrar' && (
            <button type="button" className="hover:text-white" onClick={() => setMode('recuperar')}>¿Olvidaste tu contraseña?</button>
          )}
          {mode === 'recuperar' && (
            <button type="button" className="hover:text-white" onClick={() => setMode('entrar')}>Volver a iniciar sesión</button>
          )}
        </div>
      </form>
    </div>
  );
}

function traducir(msg: string) {
  if (/Invalid login credentials/i.test(msg)) return 'Correo o contraseña incorrectos.';
  if (/Email not confirmed/i.test(msg)) return 'Confirma tu correo antes de entrar.';
  if (/already registered/i.test(msg)) return 'Ya existe una cuenta con ese correo.';
  if (/Password should be/i.test(msg)) return 'La contraseña debe tener al menos 6 caracteres.';
  return msg;
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,#2a2160_0%,#13121f_60%)] px-4 py-12">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
