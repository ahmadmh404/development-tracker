import { User } from "better-auth";

export interface SessionUser {
  userId: string;
  user: null | User;
}

export type SessionData = {
  allData: boolean;
  user: Promise<SessionUser | null>;
};
