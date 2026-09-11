import { redirect } from "next/navigation";
import Image from "next/image";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ProjectViewer from "@/components/dashboard/ProjectViewer";
import FeedbackForm from "@/components/dashboard/FeedbackForm";
import FogBackground from "@/components/FogBackground";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user?.email) {
    redirect("/dashboard/login");
  }

  const email = session.user.email!;
  const admin = createSupabaseAdminClient();

  // Asegura que exista un registro de cliente para este email
  // (por si inicia sesión antes de haber llenado el briefing).
  const { data: client } = await admin
    .from("clients")
    .upsert({ email }, { onConflict: "email", ignoreDuplicates: true })
    .select()
    .single();

  const { data: existingClient } = client
    ? { data: client }
    : await admin.from("clients").select("*").eq("email", email).single();

  const clientRow = existingClient!;

  const { data: projects } = await admin
    .from("projects")
    .select("*, project_updates(*)")
    .eq("client_id", clientRow.id)
    .order("updated_at", { ascending: false });

  // Genera URLs firmadas (60s) para las previews, en vez de exponer el bucket
  const projectsWithSignedUrls = await Promise.all(
    (projects ?? []).map(async (project: any) => {
      const updates = (project.project_updates ?? []).sort(
        (a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      const latestWithPreview = updates.find((u: any) => u.preview_path);

      let signedUrl: string | null = null;
      if (latestWithPreview?.preview_path) {
        const { data } = await admin.storage
          .from("project-previews")
          .createSignedUrl(latestWithPreview.preview_path, 60);
        signedUrl = data?.signedUrl ?? null;
      }

      return { ...project, updates, signedUrl };
    })
  );

  return (
    <div className="relative min-h-screen pb-24 pt-32">
      <FogBackground />
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-mist">Bienvenido</p>
            <h1 className="font-display text-3xl text-white">
              {clientRow.name || email}
            </h1>
          </div>
          <StatusBadge status={clientRow.status} />
        </div>

        {projectsWithSignedUrls.length === 0 ? (
          <div className="glass-panel p-8 text-center text-mist">
            Todavía no tienes proyectos activos. En cuanto confirmemos el
            alcance, verás aquí el avance en tiempo real.
          </div>
        ) : (
          <div className="space-y-8">
            {projectsWithSignedUrls.map((project) => (
              <div key={project.id} className="glass-panel p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl text-white">{project.title}</h2>
                    <p className="text-sm text-mist">Fase actual: {project.phase}</p>
                  </div>
                  <span className="text-sm font-semibold text-neo-cyan">
                    {project.progress}% completado
                  </span>
                </div>

                <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-neo-cyan to-electric-blue"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                {project.signedUrl ? (
                  <ProjectViewer imageUrl={project.signedUrl} watermarkLabel={email} />
                ) : (
                  <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-white/15 text-sm text-mist">
                    Aún no hay una vista previa disponible para este proyecto.
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  {project.updates
                    .filter((u: any) => u.message)
                    .slice(0, 4)
                    .map((u: any) => (
                      <div key={u.id} className="rounded-xl bg-white/5 p-3 text-sm">
                        <span className="font-semibold text-white">
                          {u.author === "cliente" ? "Tú" : "Victor"}:
                        </span>{" "}
                        <span className="text-mist">{u.message}</span>
                      </div>
                    ))}
                </div>

                <FeedbackForm projectId={project.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
