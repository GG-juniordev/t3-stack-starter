# ⚡ T3 Stack Starter

Welcome! This is a **production-ready** starter kit inspired by the T3 Stack philosophy: type-safe, full-stack, and fast to ship.

| Technology | Role |
|---|---|
| **Next.js 14** (App Router) | Full-stack React framework |
| **TypeScript** | End-to-end type safety |
| **Tailwind CSS** | Utility-first styling |
| **Prisma** | Type-safe ORM (SQLite by default) |
| **NextAuth.js** | Authentication (GitHub OAuth) |
| **Lucide Icons** | Beautiful open-source icons |

---

## 📁 Project Structure

```
t3-stack-starter/
├── prisma/
│   └── schema.prisma              ← Database schema (User, Note, NextAuth models)
├── src/
│   ├── app/
│   │   ├── layout.tsx             ← Root layout (ThemeProvider + SessionProvider)
│   │   ├── page.tsx               ← Landing page with feature cards
│   │   ├── globals.css            ← Tailwind directives
│   │   ├── login/
│   │   │   └── page.tsx           ← Sign-in page (GitHub OAuth)
│   │   ├── dashboard/
│   │   │   └── page.tsx           ← Protected dashboard (Prisma CRUD demo)
│   │   └── api/
│   │       ├── auth/[...nextauth]/
│   │       │   └── route.ts       ← NextAuth route handler
│   │       └── notes/
│   │           └── route.ts       ← Notes REST API (GET, POST, DELETE)
│   ├── components/
│   │   ├── navbar.tsx             ← Navigation bar with auth state
│   │   ├── theme-provider.tsx     ← next-themes wrapper
│   │   ├── theme-toggle.tsx       ← Dark/light mode toggle button
│   │   └── session-provider.tsx   ← NextAuth session wrapper
│   ├── lib/
│   │   ├── auth.ts                ← NextAuth configuration (GitHub + Prisma adapter)
│   │   └── prisma.ts              ← Prisma client singleton
│   ├── types/
│   │   └── next-auth.d.ts         ← Session type augmentation
│   └── middleware.ts              ← Route protection (/dashboard)
├── .env.example                   ← Environment variables template
├── tailwind.config.ts             ← Tailwind config with brand palette
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 🏁 Getting Started

### ⚠️ Prerequisites

- **Node.js** 18+ installed
- A **GitHub account** (for OAuth)

### 1. Install dependencies

```bash
cd t3-stack-starter
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in the values (see the section below).

### 3. Push the database schema

```bash
npx prisma db push
```

This creates the SQLite database file (`prisma/dev.db`) and all tables.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the landing page!

---

## 🔑 Environment Variables

### `NEXTAUTH_SECRET`

A random string used to encrypt tokens. Generate one:

```bash
openssl rand -base64 32
```

### `NEXTAUTH_URL`

Your app's canonical URL. For local development:

```
NEXTAUTH_URL="http://localhost:3000"
```

### GitHub OAuth (`GITHUB_CLIENT_ID` + `GITHUB_CLIENT_SECRET`)

1. Go to [github.com/settings/developers](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Application name**: T3 Starter (or anything)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click **Register application**
5. Copy the **Client ID** and generate a **Client Secret**
6. Paste them in `.env`:

```
GITHUB_CLIENT_ID="your-client-id"
GITHUB_CLIENT_SECRET="your-client-secret"
```

---

## 🌙 Dark / Light Mode

Fully configured and working out of the box:

- **next-themes** manages the current theme in `ThemeProvider`
- **ThemeToggle** component in the navbar switches between dark and light
- Tailwind `dark:` classes are used throughout — just add `dark:` variants to your styles
- The `darkMode: "class"` strategy is set in `tailwind.config.ts`

To change the brand color, edit `tailwind.config.ts`:

```ts
colors: {
  brand: {
    500: "#3b82f6", // Change this!
    // ...
  },
},
```

---

## 🗄️ Prisma Database

SQLite is used by default for zero-config local development. The schema includes:

- **User, Account, Session, VerificationToken** — required by NextAuth Prisma adapter
- **Note** — demo model for the CRUD example

### Useful commands

| Command | Description |
|---|---|
| `npx prisma db push` | Sync schema to database |
| `npx prisma studio` | Open visual database editor |
| `npx prisma migrate dev` | Create a migration |
| `npx prisma generate` | Regenerate the Prisma Client |

### Switching to PostgreSQL

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Update `.env`:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
   ```
3. Run `npx prisma db push`

---

## 🎨 Beginner's Architecture Guide

### "Where do I start?"

| I want to... | File to edit |
|---|---|
| Change the landing page | `src/app/page.tsx` |
| Change the login page | `src/app/login/page.tsx` |
| Change the dashboard | `src/app/dashboard/page.tsx` |
| Add a new page | Create `src/app/my-page/page.tsx` |
| Add a new API route | Create `src/app/api/my-route/route.ts` |
| Add a database model | `prisma/schema.prisma` then `npx prisma db push` |
| Change brand colors | `tailwind.config.ts` → `theme.extend.colors.brand` |
| Add an auth provider | `src/lib/auth.ts` → `providers` array |
| Protect a route | `src/middleware.ts` → `matcher` array |
| Add a reusable component | Create a file in `src/components/` |

### How authentication works

1. User clicks **Sign In** → redirected to `/login`
2. `/login` calls `signIn("github")` → GitHub OAuth flow
3. On success, NextAuth creates a session stored in the database via Prisma
4. `middleware.ts` protects `/dashboard/*` — unauthenticated users get redirected
5. `useSession()` hook provides session data in client components
6. `getServerSession()` provides session data in API routes

### How the notes demo works

1. Dashboard fetches `GET /api/notes` → Prisma queries notes by `userId`
2. Adding a note calls `POST /api/notes` → Prisma creates a new record
3. Deleting calls `DELETE /api/notes?id=xxx` → Prisma deletes after ownership check
4. All operations are scoped to the authenticated user

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate` | Create a database migration |

---

Built with ❤️ using Next.js, Prisma, NextAuth & Tailwind CSS
