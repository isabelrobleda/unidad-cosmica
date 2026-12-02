import Link from 'next/link';
import { PageHeader } from '@/components/Tiles';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';

export default async function Cuenta() {
  let name = 'Invitado';
  let email = '—';
  let since = '';
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      name = (data.user.user_metadata?.full_name as string) || 'Sin nombre';
      email = data.user.email ?? '—';
      since = new Date(data.user.created_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  return (
    <>
      <PageHeader title="Mi cuenta" />
      <div className="mt-6 max-w-md rounded-2xl border border-cosmos-line/60 bg-cosmos-900 p-6">
        <div className="flex items-center gap-4">
          <span className="avatar-grad flex h-14 w-14 items-center justify-center rounded-full text-xl font-semibold text-cosmos-950">
            {name.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-semibold">{name}</p>
            <p className="text-sm text-white/60">{email}</p>
          </div>
        </div>
        {since && <p className="mt-4 text-sm text-white/50">Miembro desde {since}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/instalar" className="btn-light">Instalar la app</Link>
          <form action="/auth/signout" method="post">
            <button className="btn-ghost">Cerrar sesión</button>
          </form>
        </div>
      </div>
    </>
  );
}
