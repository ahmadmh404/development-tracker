import { headers } from "next/headers";

import { auth } from ".";
import { SessionData } from "./types";

export async function currentSession({ allData = false }): SessionData["user"] {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  return {
    userId: session.user.id,
    user: allData ? session.user : null,
  };
}
