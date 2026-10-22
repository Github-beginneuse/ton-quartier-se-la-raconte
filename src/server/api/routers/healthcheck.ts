import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const healthcheckRouter = createTRPCRouter({
  ping: publicProcedure.query(() => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  })),
});
