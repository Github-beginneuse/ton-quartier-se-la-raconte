import type { Metadata } from "next";
import Link from "next/link";

import { WalkRequestForm } from "~/components/site/walk-request-form";

export const metadata: Metadata = {
  title: "Recevoir une balade",
  description:
    "Donnez un point de départ, et recevez une balade à pied commentée qui raconte l’histoire de votre quartier, avec ses sources.",
  alternates: { canonical: "/recevoir-une-balade" },
};

export default function WalkRequestPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <section>
        <p className="text-primary text-sm font-semibold">
          Test en cours, gratuit
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Votre quartier a des histoires à vous raconter
        </h1>
        <p className="text-muted-foreground mt-4 text-lg">
          Personne ne marche sans but, et les guides parlent rarement des
          quartiers. Ici, chaque balade part près de chez vous et raconte, rue
          après rue, les habitants, les bâtiments et les événements qui ont fait
          les lieux.
        </p>
      </section>

      <section aria-labelledby="comment-titre" className="mt-10">
        <h2 id="comment-titre" className="text-xl font-semibold">
          Comment ça se passe
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          <li className="border-border bg-card rounded-xl border p-4">
            <p className="font-semibold">1. Vous choisissez un départ</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Une rue, une place, un carrefour. Et, si vous voulez, un lieu qui
              vous intrigue.
            </p>
          </li>
          <li className="border-border bg-card rounded-xl border p-4">
            <p className="font-semibold">2. Nous préparons la balade</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Un trajet à pied, des histoires vérifiées, chaque fait relié à sa
              source.
            </p>
          </li>
          <li className="border-border bg-card rounded-xl border p-4">
            <p className="font-semibold">3. Vous la recevez par e-mail dans quelques jours</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Un lien à ouvrir sur votre téléphone : la carte, le texte et la
              version audio.
            </p>
          </li>
        </ol>
        <p className="text-muted-foreground mt-4 text-sm">
          Si vous habitez près de Rueil-Malmaison ou de Villeurbanne, essayez une balade déjà prête :{" "}
          <Link
            href="/balades/rueil-napo-jo"
            className="cursor-pointer underline underline-offset-4"
          >
            autour de la maison de Joséphine de Beauharnais (Rueil-Malmaison)
          </Link>{" "}
          ou{" "}
          <Link
            href="/balades/villeurbanne-grandclement"
            className="cursor-pointer underline underline-offset-4"
          >
            autour de la place Grandclément (Villeurbanne)
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="formulaire-titre" className="mt-10">
        <h2 id="formulaire-titre" className="mb-4 text-xl font-semibold">
          Recevoir ma balade
        </h2>
        <WalkRequestForm />
        <p className="text-muted-foreground mt-4 text-sm">
          Vos données servent uniquement à préparer votre balade et à vous
          l’envoyer. Elles ne sont ni revendues ni utilisées à d’autres fins.
          Détails dans la{" "}
          <Link
            href="/politique-de-confidentialite"
            className="cursor-pointer underline underline-offset-4"
          >
            politique de confidentialité
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
