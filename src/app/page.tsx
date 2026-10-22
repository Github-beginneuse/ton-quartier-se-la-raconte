import Link from "next/link";

import { Badge } from "~/components/ui/badge";
import { formatDistance, formatDuration } from "~/lib/format";
import { api } from "~/trpc/server";

// Lecture en base : rafraîchie au plus toutes les 10 min (quota Neon).
export const revalidate = 600;

export default async function HomePage() {
  const walks = await api.walk.list();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <section className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Marchez, votre quartier vous raconte son histoire
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Des balades courtes, à pied, vers un, deux ou trois lieux. En chemin : les habitants, les
          événements et les bâtiments qui ont fait le quartier, avec leurs sources.
        </p>
      </section>

      <section aria-labelledby="balades-titre">
        <h2 id="balades-titre" className="mb-4 text-xl font-semibold">
          Les balades
        </h2>
        {walks.length === 0 ? (
          <p className="text-muted-foreground">Les premières balades arrivent bientôt.</p>
        ) : (
          <ul className="grid gap-4">
            {walks.map((w) => (
              <li key={w.slug}>
                <Link
                  href={`/balades/${w.slug}`}
                  className="block cursor-pointer rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold">{w.title}</h3>
                    {w.status === "draft" && <Badge variant="outline">Brouillon</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {w.neighborhood} ·{" "}
                    <span className="font-semibold text-primary">{formatDuration(w.durationMinutes)}</span>{" "}
                    · {formatDistance(w.distanceMeters)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
