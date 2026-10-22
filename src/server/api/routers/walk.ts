import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { walks } from "~/server/db/schema";

/**
 * Les brouillons ne sont visibles qu'en local (relecture avant publication) :
 * en production, seules les balades "published" existent.
 */
const showDrafts = process.env.NODE_ENV === "development";

export const walkRouter = createTRPCRouter({
  /** Liste des balades pour l'accueil : colonnes affichées uniquement, liste bornée. */
  list: publicProcedure.query(({ ctx }) =>
    ctx.db
      .select({
        slug: walks.slug,
        title: walks.title,
        neighborhood: walks.neighborhood,
        durationMinutes: walks.durationMinutes,
        distanceMeters: walks.distanceMeters,
        status: walks.status,
      })
      .from(walks)
      .where(showDrafts ? undefined : eq(walks.status, "published"))
      .orderBy(desc(walks.createdAt))
      .limit(50),
  ),

  /** Une balade complète, avec ses lieux (dans l'ordre) et ses sources. */
  bySlug: publicProcedure
    .input(z.object({ slug: z.string().min(1).max(120) }))
    .query(async ({ ctx, input }) => {
      const walk = await ctx.db.query.walks.findFirst({
        where: showDrafts
          ? eq(walks.slug, input.slug)
          : and(eq(walks.slug, input.slug), eq(walks.status, "published")),
        columns: { createdAt: false, updatedAt: false },
        with: {
          places: {
            columns: { id: true, name: true, lat: true, lng: true, position: true },
            orderBy: (p) => [asc(p.position)],
            limit: 10,
          },
          sources: {
            columns: { id: true, claim: true, reference: true, url: true, license: true, accessedOn: true },
            limit: 100,
          },
        },
      });
      if (!walk) throw new TRPCError({ code: "NOT_FOUND" });
      return walk;
    }),
});
