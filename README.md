# Ministério de Música — Face de Cristo

Sistema de gestão de escalas, servos e eventos do Ministério de Música.

**Stack:** Java 21 + Spring Boot 3 (backend) · PostgreSQL via Supabase (banco) · React + Vite + Tailwind CSS (frontend) · JWT (autenticação)

## Estrutura

```
backend/    Spring Boot (API REST)
frontend/   React + Vite (SPA)
docker-compose.yml   ambiente local com Postgres
```

## 1. Configurar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Abra o **SQL Editor** e rode o conteúdo de [backend/src/main/resources/schema.sql](backend/src/main/resources/schema.sql) para criar as tabelas.
3. Em **Project Settings → Database**, copie a string de conexão (host, porta, usuário, senha, database).

## 2. Configurar o backend

Defina as variáveis de ambiente (ou um arquivo `.env` carregado pelo seu processo de start):

```
SUPABASE_DB_URL=jdbc:postgresql://db.<ref>.supabase.co:5432/postgres
SUPABASE_DB_USER=postgres
SUPABASE_DB_PASSWORD=<senha-do-banco>
JWT_SECRET=<string-aleatoria-longa>
FRONTEND_URL=http://localhost:5173
```

Essas variáveis alimentam [backend/src/main/resources/application.yml](backend/src/main/resources/application.yml).

Na primeira inicialização, o backend roda um seed automático (usuário admin, servos e eventos) somente se as tabelas estiverem vazias. Credenciais do admin padrão:

```
email: admin@facedecristo.com
senha: ministerio2026
```

## 3. Configurar o frontend

Copie [frontend/.env.example](frontend/.env.example) para `frontend/.env` e ajuste se necessário:

```
VITE_API_URL=http://localhost:8080/api
```

## 4. Rodar em desenvolvimento com Docker Compose

Sobe Postgres local + backend (útil para testar sem depender do Supabase):

```bash
docker compose up --build
```

Em outro terminal, rode o frontend:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

> Observação: o `docker-compose.yml` usa um Postgres local (não o Supabase). Para apontar para o Supabase em produção, defina as variáveis `SUPABASE_DB_*` apontando para o seu projeto e rode apenas o backend (sem o serviço `postgres` do compose).

## 5. Build para produção

**Backend** (gera um JAR executável):

```bash
cd backend
mvn clean package -DskipTests
java -jar target/musica-1.0.0.jar
```

**Frontend** (gera arquivos estáticos em `frontend/dist`):

```bash
cd frontend
npm run build
```

Sirva o conteúdo de `frontend/dist` por qualquer servidor estático (Nginx, Vercel, Netlify, etc.), apontando `VITE_API_URL` para a URL pública do backend.

## Papéis de usuário

- **ADMIN**: gerencia servos, eventos, escalas e usuários.
- **COORDENADOR**: visualiza tudo e gerencia escalas, mas não cria/edita servos ou usuários.
