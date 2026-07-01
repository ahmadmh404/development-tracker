import { betterAuth } from "better-auth/minimal";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  plugins: [nextCookies()],
  database: drizzleAdapter(db, {
    debugLogs: true,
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
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  logger: {
    log(level, message, ...args) {
      if (process.env.NODE_ENV === "development") {
        console.log("\n=============== BETTER_AUTH lOGGING =======\n ", {
          level: level,
          error: message,
        });
      }
    },
  },
});
