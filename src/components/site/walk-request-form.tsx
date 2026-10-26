"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

const fieldClass =
  "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-primary";

/**
 * Formulaire de demande de balade test. Champs : e-mail, point de départ (rue ou carrefour,
 * pas d'adresse complète), lieu à aller voir (facultatif), consentement. Un champ piège
 * invisible (« website ») écarte les robots.
 */
export function WalkRequestForm() {
  const [email, setEmail] = useState("");
  const [startPlace, setStartPlace] = useState("");
  const [placeToSee, setPlaceToSee] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);

  const request = api.walkRequest.create.useMutation({
    onError: (e) =>
      setError(
        e.data?.code === "TOO_MANY_REQUESTS"
          ? "Trop de demandes envoyées depuis cette connexion. Réessayez dans quelques minutes."
          : "L’envoi n’a pas abouti. Vérifiez les champs, puis réessayez.",
      ),
  });

  if (request.isSuccess) {
    return (
      <div
        role="status"
        className="border-border bg-card rounded-xl border p-6"
      >
        <p className="text-lg font-semibold">
          Merci, votre demande est bien reçue.
        </p>
        <p className="text-muted-foreground mt-2">
          Un e-mail de confirmation vient de vous être envoyé. Vous recevrez le
          lien de votre balade dès qu’elle sera prête.
        </p>
      </div>
    );
  }

  return (
    <form
      className="border-border bg-card grid gap-5 rounded-xl border p-6"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        if (!consent) {
          setError(
            "Cochez la case de consentement pour envoyer votre demande.",
          );
          return;
        }
        request.mutate({
          email,
          startPlace,
          placeToSee: placeToSee || undefined,
          consent: true,
          website: website || undefined,
        });
      }}
    >
      <div>
        <label htmlFor="email" className="font-semibold">
          Votre e-mail
        </label>
        <input
          id="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={fieldClass}
        />
        <p className="text-muted-foreground mt-1 text-sm">
          Pour vous envoyer le lien de votre balade.
        </p>
      </div>

      <div>
        <label htmlFor="startPlace" className="font-semibold">
          Votre point de départ
        </label>
        <input
          id="startPlace"
          required
          minLength={3}
          maxLength={200}
          value={startPlace}
          onChange={(e) => setStartPlace(e.target.value)}
          placeholder="Place Saint-Louis, ou angle rue Garibaldi et rue du Repos"
          className={fieldClass}
        />
        <p className="text-muted-foreground mt-1 text-sm">
          Une rue, une place ou un carrefour suffit. Inutile de donner votre
          adresse complète.
        </p>
      </div>

      <div>
        <label htmlFor="placeToSee" className="font-semibold">
          Un lieu que vous aimeriez aller voir{" "}
          <span className="text-muted-foreground font-normal">
            (facultatif)
          </span>
        </label>
        <textarea
          id="placeToSee"
          maxLength={500}
          rows={3}
          value={placeToSee}
          onChange={(e) => setPlaceToSee(e.target.value)}
          placeholder="Un bâtiment, une plaque, un parc qui vous intrigue…"
          className={fieldClass}
        />
      </div>

      {/* Champ piège : invisible pour les personnes, rempli par les robots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="accent-primary mt-1 h-6 w-6 shrink-0 cursor-pointer"
        />
        <label htmlFor="consent" className="cursor-pointer text-sm">
          J’accepte que mon e-mail, mon point de départ et le lieu indiqué
          soient utilisés pour préparer ma balade et me l’envoyer. Ces données
          sont conservées jusqu’à la fin du test, et au plus 12 mois. Je peux
          demander leur suppression à tout moment.
        </label>
      </div>

      {error && (
        <p role="alert" className="text-destructive text-sm font-semibold">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={request.isPending}
        className="bg-primary text-primary-foreground focus-visible:outline-primary min-h-12 cursor-pointer rounded-md px-5 py-3 font-semibold hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait disabled:opacity-70"
      >
        {request.isPending ? "Envoi en cours…" : "Recevoir ma balade"}
      </button>
    </form>
  );
}
