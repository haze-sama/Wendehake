import { NextResponse } from "next/server";
import { generateBriefingContent } from "@/lib/gemini";
import { renderBriefingPdf } from "@/lib/pdf/briefing-pdf";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type BriefingRequestBody = {
  projectTypes: string[];
  goal: string;
  currentSituation: string;
  mainObstacle: string;
  budget: string;
  timeline: string;
  modality: "fases" | "paquete";
  name: string;
  company: string;
  email: string;
  phone?: string;
};

export async function POST(req: Request) {
  let body: BriefingRequestBody;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (!body.email || !body.name || !body.company || body.projectTypes?.length === 0) {
    return NextResponse.json(
      { error: "Faltan campos obligatorios (nombre, empresa, email o tipo de proyecto)." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseAdminClient();

  try {
    // 1. Crear o actualizar el registro del cliente (estado inicial: lead)
    const { data: client, error: clientError } = await supabase
      .from("clients")
      .upsert(
        {
          email: body.email,
          name: body.name,
          company: body.company,
          phone: body.phone ?? null,
        },
        { onConflict: "email" }
      )
      .select()
      .single();

    if (clientError || !client) {
      throw clientError ?? new Error("No se pudo crear el registro del cliente.");
    }

    // 2. Generar el contenido estructurado con Gemini
    const content = await generateBriefingContent(body);

    // 3. Renderizar el PDF
    const pdfBytes = await renderBriefingPdf(content, {
      clientName: body.name,
      company: body.company,
      date: new Date().toLocaleDateString("es-CO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });

    // 4. Subir el PDF al bucket privado 'briefings'
    const filePath = `${client.id}/${Date.now()}.pdf`;
    const { error: uploadError } = await supabase.storage
      .from("briefings")
      .upload(filePath, Buffer.from(pdfBytes), {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) throw uploadError;

    // 5. Guardar el registro del briefing
    const { error: briefingError } = await supabase.from("briefings").insert({
      client_id: client.id,
      form_data: body,
      briefing_json: content,
      pdf_path: filePath,
    });

    if (briefingError) throw briefingError;

    // 6. Marcar al cliente como "briefing_enviado" (si aún era 'lead')
    await supabase
      .from("clients")
      .update({ status: "briefing_enviado" })
      .eq("id", client.id)
      .eq("status", "lead");

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error generando el briefing:", err);
    return NextResponse.json(
      { error: "No se pudo generar el briefing. Intenta de nuevo en unos minutos." },
      { status: 500 }
    );
  }
}
