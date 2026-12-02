import { TopNav, BottomNav } from '@/components/Nav';
import { InstallBanner } from '@/components/Pwa';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let initial = 'U';
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    const name = (data.user?.user_metadata?.full_name as string) || data.user?.email || 'U';
    initial = name.trim().charAt(0).toUpperCase();
  }

  return (
    <>
      {!supabaseConfigured && (
        <div className="bg-oro/90 px-4 py-1.5 text-center text-xs font-medium text-cosmos-950">
          Vista previa: Supabase aún no está conectado, así que las cuentas no están activas.
        </div>
      )}
      <TopNav initial={initial} />
      <main className="mx-auto max-w-6xl px-4 pb-28 md:px-6 md:pb-16">{children}</main>
      <BottomNav />
      <InstallBanner />
    </>
  );
}
