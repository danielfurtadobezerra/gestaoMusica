create extension if not exists "pgcrypto";

create table if not exists usuarios (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text unique not null,
  senha_hash text not null,
  role text not null default 'COORDENADOR',
  ativo boolean default true,
  criado_em timestamptz default now()
);

create table if not exists servos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  roles text[] not null default '{}',
  disponibilidade text[] not null default '{}',
  ativo boolean default true,
  cor text not null default '#0F6E56',
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now()
);

create table if not exists eventos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  data date not null,
  tipo text not null,
  observacoes text,
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now()
);

create table if not exists escalas (
  id uuid primary key default gen_random_uuid(),
  evento_id uuid not null references eventos(id) on delete cascade,
  servo_id uuid not null references servos(id) on delete cascade,
  adicionado_por uuid references usuarios(id),
  adicionado_em timestamptz default now(),
  unique(evento_id, servo_id)
);

create index if not exists idx_escalas_evento on escalas(evento_id);
create index if not exists idx_escalas_servo on escalas(servo_id);
create index if not exists idx_eventos_data on eventos(data);

create table if not exists grupos_fixos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  tipo text not null,
  dia_semana text not null,
  horario text,
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now()
);

create table if not exists grupo_fixo_servos (
  grupo_id uuid not null references grupos_fixos(id) on delete cascade,
  servo_id uuid not null references servos(id) on delete cascade,
  primary key (grupo_id, servo_id)
);

create index if not exists idx_grupo_fixo_servos_grupo on grupo_fixo_servos(grupo_id);
create index if not exists idx_grupo_fixo_servos_servo on grupo_fixo_servos(servo_id);
create index if not exists idx_grupos_fixos_tipo on grupos_fixos(tipo);
