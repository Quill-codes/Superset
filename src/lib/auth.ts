import { auth } from "@/auth";

/**
 * Utility function to get the current session user
 * Can be used in Server Components, Server Actions, and API routes
 */
export async function currentUser() {
  const session = await auth();
  return session?.user;
}

/**
 * Utility function to get the current session user's ID
 * Can be used in Server Components, Server Actions, and API routes
 */
export async function currentUserId() {
  const session = await auth();
  return session?.user?.id;
}
