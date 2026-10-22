import { pgTableCreator } from "drizzle-orm/pg-core";

/**
 * Multi-project schema prefix - every table name is automatically prefixed
 * with the project name to allow sharing a Neon DB across projects.
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator((name) => `ton-quartier-se-la-raconte_${name}`);
