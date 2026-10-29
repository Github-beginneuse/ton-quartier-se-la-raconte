import { relations } from "drizzle-orm";
import { foreignKey, index, pgTableCreator } from "drizzle-orm/pg-core";

/**
 * Multi-project schema prefix - every table name is automatically prefixed
 * with the project name to allow sharing a Neon DB across projects.
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator((name) => `ton-quartier-se-la-raconte_${name}`);

/** Position sur la carte, dans l'ordre [longitude, latitude] (convention GeoJSON). */
export type LngLat = [number, number];

/**
 * Une balade : un parcours fixe vers 1 à 3 lieux, avec un texte en trois temps
 * (aller : présentation, autour du lieu : le tour, retour : anecdotes).
 * Une balade en aller simple a un retour vide (anecdotes = "") : la partie n'est pas affichée.
 * Une balade en "draft" n'apparaît jamais sur le site en ligne.
 */
export const walks = createTable(
  "walk",
  (d) => ({
    id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
    slug: d.varchar({ length: 120 }).notNull().unique(),
    title: d.varchar({ length: 200 }).notNull(),
    neighborhood: d.varchar({ length: 120 }).notNull(),
    durationMinutes: d.integer().notNull(),
    distanceMeters: d.integer().notNull(),
    safetyNote: d.text().notNull(),
    intro: d.text().notNull(),
    tour: d.text().notNull(),
    anecdotes: d.text().notNull(),
    /** Facultatif : une façade, une plaque... */
    thingsToSpot: d.jsonb().$type<string[]>(),
    /** Tracé dessiné une fois à la création, rue par rue. */
    route: d.jsonb().$type<LngLat[]>().notNull(),
    status: d.varchar({ length: 16 }).$type<"draft" | "published">().notNull().default("draft"),
    createdAt: d.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: d.timestamp({ withTimezone: true }).$onUpdate(() => new Date()),
  }),
  (t) => [index("walk_status_idx").on(t.status)],
);

export const places = createTable(
  "place",
  (d) => ({
    id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
    walkId: d.integer().notNull(),
    name: d.varchar({ length: 200 }).notNull(),
    lat: d.doublePrecision().notNull(),
    lng: d.doublePrecision().notNull(),
    position: d.integer().notNull(),
  }),
  // Nom de contrainte court : le nom généré dépasserait 63 caractères (tronqué par Postgres).
  (t) => [
    index("place_walk_idx").on(t.walkId),
    foreignKey({ name: "place_walk_fk", columns: [t.walkId], foreignColumns: [walks.id] }).onDelete("cascade"),
  ],
);

/** Chaque affirmation du texte est rattachée à sa source (citée par écrit, jamais à l'oral). */
export const sources = createTable(
  "source",
  (d) => ({
    id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
    walkId: d.integer().notNull(),
    claim: d.text().notNull(),
    reference: d.text().notNull(),
    url: d.text(),
    license: d.varchar({ length: 120 }),
    accessedOn: d.date().notNull(),
  }),
  (t) => [
    index("source_walk_idx").on(t.walkId),
    foreignKey({ name: "source_walk_fk", columns: [t.walkId], foreignColumns: [walks.id] }).onDelete("cascade"),
  ],
);

export const walksRelations = relations(walks, ({ many }) => ({
  places: many(places),
  sources: many(sources),
}));

export const placesRelations = relations(places, ({ one }) => ({
  walk: one(walks, { fields: [places.walkId], references: [walks.id] }),
}));

export const sourcesRelations = relations(sources, ({ one }) => ({
  walk: one(walks, { fields: [sources.walkId], references: [walks.id] }),
}));

/**
 * Demandes de balade test (page /recevoir-une-balade).
 * Données personnelles : uniquement le nécessaire (pas d'adresse complète, une rue ou
 * un carrefour). Conservation : jusqu'à la fin du test, au plus 12 mois après
 * l'inscription, puis suppression (voir CLAUDE.md, « Données personnelles »).
 */
export const walkRequests = createTable("walk_request", (d) => ({
  id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
  email: d.varchar({ length: 254 }).notNull(),
  startPlace: d.varchar({ length: 200 }).notNull(),
  placeToSee: d.varchar({ length: 500 }),
  consentAt: d.timestamp({ withTimezone: true }).notNull(),
  createdAt: d.timestamp({ withTimezone: true }).notNull().defaultNow(),
}));
