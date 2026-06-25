# Next.js 16+ Authentication Architectural Patterns

## Better Auth with Drizzle Adapter (Server-only)

_Centralized authentication configuration using Better Auth with Drizzle ORM adapter for PostgreSQL. Provides session management, social authentication (Google), and database-backed user sessions._

### 🛠️ Code Blueprint

1. Usage in `lib/auth/index.ts` for server-side authentication configuration

```typescript
// Enforce Environment: Server-only
import { db } from "../db";

import { betterAuth } from "better-auth/minimal";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  user: {
    modelName: "users",
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
```

2. Usage in `app/api/auth/[...all]/route.ts` for Next.js App Router route handlers

```typescript
// Enforce Environment: Server-only (Edge-compatible)
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);
```

### ⚙️ Dependencies & Constraints

- **Imports:** `@/lib/db` (internal Drizzle instance), `better-auth/minimal`, `better-auth/adapters/drizzle`, `better-auth/next-js`
- **Environment Variables:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `DATABASE_URL`
- **Database:** Requires Drizzle ORM with PostgreSQL schema including `users`, `sessions`, `accounts`, `verification_tokens` tables
- **Next.js Features:** App Router Route Handlers (`route.ts`), Edge Runtime compatible via `better-auth/next-js`
- **Runtime:** Edge-compatible via `better-auth/next-js` adapter

---

## Auth Route Group Layout (Server Component)

_Route group layout for authentication pages providing centered, full-screen layout for sign-in/sign-up pages._

### 🛠️ Code Blueprint

1. Usage in `app/(auth)/layout.tsx` for auth route group layout

```typescript
// Enforce Environment: Server-only (React Server Component)
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      {children}
    </div>
  );
}
```

### ⚙️ Dependencies & Constraints

- **Imports:** `react` (ReactNode type)
- **Component Context:** Must be used within App Router route group `(auth)`
- **Next.js Features:** Route Groups (`(auth)`), React Server Components (default)

---

## Unified Auth Form Component (Client Component)

_Reusable authentication form component supporting both sign-in and sign-up flows with Google OAuth button. Uses shadcn/ui components for consistent styling._

### 🛠️ Code Blueprint

1. Usage in `components/auth/auth-form.tsx` for unified auth form

```typescript
// Enforce Environment: Client-only ("use client")
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";

interface AuthFormProps {
  type: "sign-in" | "sign-up";
  props?: React.ComponentProps<typeof Card>;
}

export function AuthForm({ props, type }: AuthFormProps) {
  const formTitle = type === "sign-in" ? "Welcome Back" : "Create an account";

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>{formTitle}</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Field>
              <Button type="submit">Create Account</Button>
              <Button variant="outline" type="button">
                Sign up with Google
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
```

2. Usage in `app/(auth)/sign-in/page.tsx` and `app/(auth)/sign-up/page.tsx` for page-level composition

```typescript
// Enforce Environment: Server Component (page.tsx is RSC by default)
import { AuthForm } from "@/components/auth/auth-form";

export default function SignInPage() {
  return <AuthForm type="sign-in" />;
}

// SignUpPage.tsx
export default function SignUpPage() {
  return <AuthForm type="sign-up" />;
}
```

### ⚙️ Dependencies & Constraints

- **Imports:** `@/components/ui/button`, `@/components/ui/card`, `@/components/ui/field` (shadcn/ui primitives)
- **Component Context:** Client Component (`"use client"`), requires shadcn/ui components
- **Component Composition:** Composed into Server Component pages via route group `(auth)`
- **Form Handling:** Currently uses native `<form>` with native submit; ready for `react-hook-form` + Zod integration

---

## Better Auth Session Provider Pattern (Client Component)

_Client-side session provider wrapping application for session access via `useSession` hook._

### 🛠️ Code Blueprint

1. Usage in `components/auth/auth-provider.tsx` (inferred pattern from better-auth docs)

```typescript
// Enforce Environment: Client-only ("use client")
"use client";

import { SessionProvider } from "better-auth/react";
import { ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return <SessionProvider>{children}</SessionProvider>;
}
```

2. Usage in root layout `app/layout.tsx` for app-wide session context

```typescript
// Enforce Environment: Server Component (but wraps Client Provider)
import { AuthProvider } from "@/components/auth/auth-provider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

### ⚙️ Dependencies & Constraints

- **Imports:** `better-auth/react` (SessionProvider), `react` (ReactNode)
- **Component Context:** Must wrap entire application in root layout
- **Dependencies:** `better-auth/react` client package
- **Session Access:** Enables `useSession()` hook in any Client Component