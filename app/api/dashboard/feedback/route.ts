import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const { projectId, message } = await req.json();

  if (!projectId || !message?.trim()) {
    return NextResponse.json({ error: "Faltan datos." }, { status: 400 });
  }

  const supabase = createSupabaseServerClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  // Esta operación respeta Row Level Security: solo puede insertarse
  // si `project_id` pertenece a un proyecto del cliente autenticado
  // (ver policy "cliente inserta sus propias correcciones" en schema.sql).
  const { error } = await supabase.from("project_updates").insert({
    project_id: projectId,
    author: "cliente",
    message,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 403 });
  }

  return NextResponse.json({ success: true });
}
