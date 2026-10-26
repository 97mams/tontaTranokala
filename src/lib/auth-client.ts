import { createAuthClient } from "better-auth/react";
import { convexClient } from "@convex-dev/better-auth/client/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { adminClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [convexClient(), adminClient(),tanstackStartCookies()],
});
