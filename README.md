# Unidad Cósmica · App

Web app de la Escuela Unidad Cósmica (Next.js 15 + Supabase + Tailwind), basada en la propuesta de interfaz del PDF y en el catálogo de unidadcosmica.com.

## Correr en local
```bash
npm install
cp .env.example .env.local   # pegar URL y anon key de Supabase
npm run dev                  # http://localhost:3000
```
Sin `.env.local` la app abre en "modo vista previa" (todo visible, sin cuentas).

## Supabase
1. SQL Editor → pegar `supabase/schema.sql` → Run.
2. Authentication → URL Configuration: Site URL = dominio de Vercel; Redirect URLs = `https://<dominio>/auth/callback` y `http://localhost:3000/auth/callback`.

## Vercel
Importar el repo y añadir `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en Environment Variables.

## Estructura
- `app/login` – iniciar sesión, crear cuenta, recuperar contraseña
- `app/(app)` – Inicio, Escuela, Videos, Biblioteca, Comunidad, Mi cuenta, `curso/[slug]/[capítulo]`
- `lib/catalog.ts` – contenido placeholder (se moverá a las tablas `courses` / `lessons`)
- `middleware.ts` – protege todas las páginas excepto `/login` y `/auth`
