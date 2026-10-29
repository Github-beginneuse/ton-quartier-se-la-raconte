import { TRPCError } from "@trpc/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AudioPlayer } from "~/components/site/audio-player";
import { MapLoader } from "~/components/site/map-loader";
import { Badge } from "~/components/ui/badge";
import { formatDate, formatDistance, formatDuration } from "~/lib/format";
import { getWalkAudio } from "~/lib/walk-audio";
import { api } from "~/trpc/server";

// Lecture en base : rafraîchie au plus toutes les 10 min (quota Neon).
export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

async function getWalk(slug: string) {
  try {
    return await api.walk.bySlug({ slug });
  } catch (e) {
    if (e instanceof TRPCError && e.code === "NOT_FOUND") notFound();
    throw e;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const walk = await getWalk(slug);
  return {
    title: walk.title,
    description: `Balade à pied, ${walk.neighborhood} : ${formatDuration(walk.durationMinutes)}, ${formatDistance(walk.distanceMeters)}.`,
    alternates: { canonical: `/balades/${walk.slug}` },
  };
}

/**
 * Un texte stocké en paragraphes séparés par une ligne vide.
 * Un paragraphe qui commence par "## " est un intertitre : la rue où l'on arrive.
 * Les repères de mise en espace ({@lieu}, {arrêt}...) sont retirés à l'enregistrement ;
 * on les retire aussi ici, au cas où.
 */
function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .replace(/^(?:\{[^}\n]*\}[ \t]*)+/gm, "")
        .split(/\n\s*\n/)
        .filter((p) => p.trim() !== "")
        .map((p, i) =>
          p.trim().startsWith("## ") ? (
            <h3 key={i} className="mt-8 text-lg font-semibold text-primary first:mt-0">
              {p.trim().slice(3)}
            </h3>
          ) : (
            <p key={i} className="mt-4 leading-relaxed first:mt-0">
              {p.trim()}
            </p>
          ),
        )}
    </>
  );
}

/** Une balade en aller simple n'a pas de retour (texte vide), parfois pas d'arrêt sur place. */
const hasText = (text: string) => text.replace(/^(?:\{[^}\n]*\}[ \t]*)+/gm, "").trim() !== "";

export default async function WalkPage({ params }: Props) {
  const { slug } = await params;
  const walk = await getWalk(slug);
  const audio = getWalkAudio(walk.slug);

  const markers = walk.places.map((p) => ({
    id: String(p.id),
    lat: p.lat,
    lng: p.lng,
    label: p.name,
    order: p.position,
  }));

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <article>
        <header>
          {walk.status === "draft" && (
            <Badge variant="outline" className="mb-3">
              Brouillon : visible seulement en local
            </Badge>
          )}
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{walk.title}</h1>
          <p className="mt-3 text-muted-foreground">
            {walk.neighborhood} ·{" "}
            <span className="font-semibold text-primary">{formatDuration(walk.durationMinutes)}</span> ·{" "}
            {formatDistance(walk.distanceMeters)}
          </p>
        </header>

        <aside
          aria-label="Consigne de sécurité"
          className="mt-6 rounded-xl border border-border bg-card p-4 text-sm"
        >
          <p className="font-semibold">Avant de partir</p>
          <p className="mt-1">{walk.safetyNote}</p>
        </aside>

        {audio && (
          <p className="mt-4 text-sm text-muted-foreground">
            Cette balade existe aussi en version audio, à écouter ou à télécharger pour chaque partie.
            Voix générée par intelligence artificielle à partir de la voix de l’autrice.
          </p>
        )}

        <section aria-labelledby="carte-titre" className="mt-8">
          <h2 id="carte-titre" className="mb-3 text-xl font-semibold">
            Le trajet
          </h2>
          <MapLoader markers={markers} route={walk.route} height={380} />
          <ol className="mt-4 grid gap-1 text-sm">
            {walk.places.map((p) => (
              <li key={p.id}>
                <span className="font-semibold">{p.position}.</span> {p.name}
              </li>
            ))}
          </ol>
          <noscript>
            <ul className="mt-4 text-sm">
              {walk.places.map((p) => (
                <li key={p.id}>
                  {p.name} (
                  <a href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`}>
                    voir sur Google Maps
                  </a>
                  )
                </li>
              ))}
            </ul>
          </noscript>
        </section>

        <section aria-labelledby="aller-titre" className="mt-10">
          <h2 id="aller-titre" className="mb-3 text-xl font-semibold">
            En chemin
          </h2>
          {audio?.aller && <AudioPlayer track={audio.aller} label="en chemin" />}
          <Paragraphs text={walk.intro} />
        </section>

        {hasText(walk.tour) && (
          <section aria-labelledby="tour-titre" className="mt-10">
            <h2 id="tour-titre" className="mb-3 text-xl font-semibold">
              Sur place
            </h2>
            {audio?.["sur-place"] && <AudioPlayer track={audio["sur-place"]} label="sur place" />}
            <Paragraphs text={walk.tour} />
          </section>
        )}

        {walk.thingsToSpot && walk.thingsToSpot.length > 0 && (
          <section aria-labelledby="reperer-titre" className="mt-10">
            <h2 id="reperer-titre" className="mb-3 text-xl font-semibold">
              À repérer
            </h2>
            <ul className="list-disc space-y-1 pl-5">
              {walk.thingsToSpot.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {hasText(walk.anecdotes) && (
          <section aria-labelledby="retour-titre" className="mt-10">
            <h2 id="retour-titre" className="mb-3 text-xl font-semibold">
              Au retour
            </h2>
            {audio?.retour && <AudioPlayer track={audio.retour} label="au retour" />}
            <Paragraphs text={walk.anecdotes} />
          </section>
        )}

        <section aria-labelledby="sources-titre" className="mt-12 border-t border-border pt-8">
          <h2 id="sources-titre" className="mb-3 text-xl font-semibold">
            Sources
          </h2>
          <ol className="list-decimal space-y-3 pl-5 text-sm">
            {walk.sources.map((s) => (
              <li key={s.id}>
                <p>{s.claim}</p>
                <p className="text-muted-foreground">
                  {s.url ? (
                    <a
                      href={s.url}
                      className="cursor-pointer underline underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.reference}
                    </a>
                  ) : (
                    s.reference
                  )}
                  {s.license ? ` · ${s.license}` : ""} · consulté le {formatDate(s.accessedOn)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  );
}
