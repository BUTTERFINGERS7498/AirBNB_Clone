import { cookies } from "next/headers";
import { parseSession, type SessionUser } from "./session";

export async function readServerSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  return parseSession(jar.get("airbnb-clone-user")?.value);
}
