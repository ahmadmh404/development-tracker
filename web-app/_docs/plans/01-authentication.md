# Feature Plan

**Name**: Authentication
**Tool**: Better-Auth.

## Setup ✅

1. Add `users` table to the database schema.
2. Install the Package.
3. Add `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` to `env`.
4. Add `auth.ts` file to define the `better-auth` instance configuration.
5. Configure the database inside the `better-auth` configuration.
6. Add the route handler in `/api/auth/[...all]/route.ts`.
7. Get `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `.env`.
   - Add Authorized Javascript Origin like `http://localhost:3000`
   - Add Authorized Redirect URL like `http://localhost:3000/api/auth/callback/google`

8. Add Better Auth Needed `generate` CLI Command.
9. Enable `socialProviders` in the `auth.ts` configuration.
10. Add necessary tables `user`, `verification`, `session` and `account` and define it's relations.
