import { createClient } from "@supabase/supabase-js";

/**
 * Cliente con privilegios de administrador (secret key).
 * Ignora RLS por completo. Úsalo únicamente dentro de
 * app/api/**\/route.ts — jamás lo importes en un componente
 * de cliente ("use client") ni lo expongas al navegador.
 */
export function createSupabaseAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
