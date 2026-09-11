-- ============================================================
-- Ejecutar este script UNA VEZ en Supabase → SQL Editor
-- ============================================================

-- Extensión para generar UUIDs
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Tabla: clients
-- Un cliente por email. El estado se cambia MANUALMENTE aquí
-- (Table Editor o SQL Editor) cuando confirmas un pago.
-- ------------------------------------------------------------
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  company text,
  phone text,
  -- lead -> briefing_enviado -> cliente_pagado -> en_progreso -> entregado
  status text not null default 'lead',
  created_at timestamptz not null default now()
);

-- Ejemplo de cómo cambiar el estado manualmente cuando confirmas el pago:
--   update clients set status = 'cliente_pagado' where email = 'nombre@empresa.com';

-- ------------------------------------------------------------
-- Tabla: briefings
-- Un registro por cada briefing generado con Gemini.
-- ------------------------------------------------------------
create table if not exists briefings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  form_data jsonb not null,
  briefing_json jsonb,       -- respuesta estructurada de Gemini
  pdf_path text,             -- ruta dentro del bucket 'briefings'
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Tabla: projects
-- Un proyecto activo por cliente (puede haber varios).
-- ------------------------------------------------------------
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  title text not null,
  phase text not null default 'Kickoff',
  progress int not null default 0, -- 0 a 100
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Tabla: project_updates
-- Avances subidos por ti (previews) + correcciones del cliente.
-- ------------------------------------------------------------
create table if not exists project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  author text not null default 'victor', -- 'victor' | 'cliente'
  message text,
  preview_path text, -- ruta dentro del bucket 'project-previews', null si es solo texto
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- El cliente solo puede leer/escribir SUS PROPIOS datos,
-- identificado por el email de su sesión de Supabase Auth.
-- ============================================================

alter table clients enable row level security;
alter table projects enable row level security;
alter table project_updates enable row level security;
alter table briefings enable row level security;

create policy "cliente lee su propio registro"
  on clients for select
  using (email = auth.jwt() ->> 'email');

create policy "cliente lee sus propios proyectos"
  on projects for select
  using (
    client_id in (
      select id from clients where email = auth.jwt() ->> 'email'
    )
  );

create policy "cliente lee las actualizaciones de sus proyectos"
  on project_updates for select
  using (
    project_id in (
      select p.id from projects p
      join clients c on c.id = p.client_id
      where c.email = auth.jwt() ->> 'email'
    )
  );

create policy "cliente inserta sus propias correcciones"
  on project_updates for insert
  with check (
    author = 'cliente'
    and project_id in (
      select p.id from projects p
      join clients c on c.id = p.client_id
      where c.email = auth.jwt() ->> 'email'
    )
  );

-- Las tablas `briefings` NO tienen policy de select para clientes:
-- solo el backend (con la secret key, que ignora RLS) puede leerlas.
-- Esto evita que un cliente vea el JSON crudo de precios de otros.

-- ============================================================
-- Storage buckets (privados — se acceden solo con signed URLs
-- generadas desde el backend, nunca con URL pública directa)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('briefings', 'briefings', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('project-previews', 'project-previews', false)
on conflict (id) do nothing;
