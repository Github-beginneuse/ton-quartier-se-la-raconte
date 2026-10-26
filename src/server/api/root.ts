import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

import { healthcheckRouter } from "~/server/api/routers/healthcheck";
import { walkRouter } from "~/server/api/routers/walk";
import { walkRequestRouter } from "~/server/api/routers/walk-request";
/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  healthcheck: healthcheckRouter,
  walk: walkRouter,
  walkRequest: walkRequestRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 */
export const createCaller = createCallerFactory(appRouter);
