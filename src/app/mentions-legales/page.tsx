import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalNoticePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Mentions légales</h1>

      <section className="mt-8 space-y-2">
        <h2 className="text-xl font-semibold">Éditeur du site</h2>
        <p>
          Ce site est édité par une personne physique, à titre non professionnel. Conformément à
          l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie
          numérique, son identité a été communiquée à l’hébergeur.
        </p>
        <p>Directrice de la publication : Joséphine B.</p>
        <p>
          Contact :{" "}
          <a href="mailto:ballandj@lavache.com" className="cursor-pointer underline underline-offset-4">
            ballandj@lavache.com
          </a>
        </p>
      </section>

      <section className="mt-8 space-y-2">
        <h2 className="text-xl font-semibold">Hébergeur</h2>
        <p>
          Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.{" "}
          <a
            href="https://vercel.com"
            className="cursor-pointer underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            vercel.com
          </a>
        </p>
      </section>

      <section className="mt-8 space-y-2">
        <h2 className="text-xl font-semibold">Utilisation du site</h2>
        <p>
          Les balades sont proposées à titre d’information. Pendant la marche, restez attentif à la
          circulation et respectez le code de la route : l’éditeur ne peut être tenu responsable
          d’un accident survenu pendant une balade.
        </p>
      </section>

      <section className="mt-8 space-y-2">
        <h2 className="text-xl font-semibold">Propriété intellectuelle et sources</h2>
        <p>
          Les textes des balades sont rédigés pour ce site. Chaque affirmation renvoie à sa source,
          citée en bas de la page de la balade avec sa licence. Les contenus réutilisés restent
          soumis à leur licence d’origine (par exemple Licence Ouverte Etalab 2.0, Creative Commons
          BY-SA).
        </p>
        <p>
          Fonds de carte : OpenFreeMap. Données cartographiques : © contributeurs OpenStreetMap,
          sous licence ODbL.
        </p>
      </section>

      <section className="mt-8 space-y-2">
        <h2 className="text-xl font-semibold">Données personnelles</h2>
        <p>
          Le site ne demande pas de compte. La page « Recevoir une balade » recueille, avec votre accord, une adresse e-mail et un point de départ pour préparer une balade. Le détail des données traitées figure dans la{" "}
          <Link href="/politique-de-confidentialite" className="cursor-pointer underline underline-offset-4">
            politique de confidentialité
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
