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
        <p className="text-muted-foreground mt-4 text-lg">
          Des balades courtes, à pied, vers un, deux ou trois lieux. En chemin :
          les habitants, les événements et les bâtiments qui ont fait le
          quartier, avec leurs sources.
        </p>
        <Link
          href="/recevoir-une-balade"
          className="bg-primary text-primary-foreground focus-visible:outline-primary mt-6 inline-flex min-h-12 cursor-pointer items-center rounded-md px-5 py-3 font-semibold hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Recevoir une balade près de chez moi
        </Link>
      </section>

      <section aria-labelledby="balades-titre">
        <h2 id="balades-titre" className="mb-4 text-xl font-semibold">
          Les balades
        </h2>
        {walks.length === 0 ? (
          <p className="text-muted-foreground">
            Les premières balades arrivent bientôt.
          </p>
        ) : (
          <ul className="grid gap-4">
            {walks.map((w) => (
              <li key={w.slug}>
                <Link
                  href={`/balades/${w.slug}`}
                  className="border-border bg-card hover:border-primary focus-visible:outline-primary block cursor-pointer rounded-xl border p-5 transition-colors focus-visible:outline-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold">{w.title}</h3>
                    {w.status === "draft" && (
                      <Badge variant="outline">Brouillon</Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {w.neighborhood} ·{" "}
                    <span className="text-primary font-semibold">
                      {formatDuration(w.durationMinutes)}
                    </span>{" "}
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
