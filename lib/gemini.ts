export type BriefingBlock = {
  titulo: string;
  descripcion: string;
  entregables: string[];
  precio_estimado: string;
  duracion_estimada: string;
};

export type BriefingContent = {
  resumen_ejecutivo: string;
  diagnostico: string;
  bloques: BriefingBlock[];
  precio_paquete_completo: string;
  ahorro_paquete: string;
  siguiente_paso: string;
};

type BriefingInput = {
  projectTypes: string[];
  goal: string;
  currentSituation: string;
  mainObstacle: string;
  budget: string;
  timeline: string;
  modality: string;
  name: string;
  company: string;
};

const SYSTEM_INSTRUCTIONS = `Eres el consultor senior de Victor Wendehake, freelancer de desarrollo web, diseño UI/UX y producción de marca en Bogotá.
A partir de las respuestas de un prospecto, redacta un briefing profesional y persuasivo en español, dirigido a un tomador de decisión (C-level).
Divide el trabajo en bloques independientes (cada uno debe poder contratarse por separado), con un precio estimado en USD coherente con el rango de presupuesto indicado y las tarifas de mercado freelance en Latinoamérica para consultoría senior.
Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, sin backticks, con esta forma exacta:
{
  "resumen_ejecutivo": string,
  "diagnostico": string,
  "bloques": [
    { "titulo": string, "descripcion": string, "entregables": string[], "precio_estimado": string, "duracion_estimada": string }
  ],
  "precio_paquete_completo": string,
  "ahorro_paquete": string,
  "siguiente_paso": string
}`;

export async function generateBriefingContent(
  input: BriefingInput
): Promise<BriefingContent> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY no está configurada en las variables de entorno.");
  }

  const prompt = `Datos del prospecto:
- Empresa: ${input.company}
- Contacto: ${input.name}
- Tipos de proyecto solicitados: ${input.projectTypes.join(", ")}
- Objetivo principal: ${input.goal}
- Situación actual: ${input.currentSituation}
- Principal obstáculo: ${input.mainObstacle}
- Rango de presupuesto: ${input.budget}
- Plazo deseado: ${input.timeline}
- Modalidad preferida: ${input.modality === "fases" ? "por fases independientes" : "paquete completo unificado"}

Genera el briefing en el formato JSON indicado.`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTIONS }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.6,
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Error de la API de Gemini (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini no devolvió contenido utilizable.");
  }

  return JSON.parse(text) as BriefingContent;
}
