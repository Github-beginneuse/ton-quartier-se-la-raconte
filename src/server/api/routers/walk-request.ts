import { z } from "zod";

import { createTRPCRouter, rateLimitedProcedure } from "~/server/api/trpc";
import { walkRequests } from "~/server/db/schema";
import { escapeForBrevo, sendMail } from "~/server/mail";

/** Neutralise le « {{ » que Brevo interprète comme un gabarit dans le texte brut. */
const plain = (s: string) => s.replace(/\{\{/g, "{ {");

export const walkRequestRouter = createTRPCRouter({
  /**
   * Demande d'une balade test : enregistrement, e-mail à l'éditrice (avec tout ce qu'il
   * faut pour créer la balade), e-mail de confirmation à la personne.
   * Les e-mails sont « au mieux » : la demande est enregistrée même si un envoi échoue.
   */
  create: rateLimitedProcedure
    .input(
      z.object({
        email: z.string().trim().email().max(254),
        startPlace: z.string().trim().min(3).max(200),
        placeToSee: z.string().trim().max(500).optional(),
        consent: z.literal(true),
        website: z.string().max(200).optional(), // champ piège anti-robots
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Champ piège rempli : c'est un robot. On répond comme si tout allait bien.
      if (input.website) return { success: true };

      const placeToSee = input.placeToSee !== undefined && input.placeToSee.length > 0 ? input.placeToSee : null;
      const [saved] = await ctx.db
        .insert(walkRequests)
        .values({
          email: input.email,
          startPlace: input.startPlace,
          placeToSee,
          consentAt: new Date(),
        })
        .returning({ id: walkRequests.id, createdAt: walkRequests.createdAt });

      // E-mails désactivés tant que l'expéditeur n'est pas sur un domaine authentifié chez
      // Brevo : lavache.com (domaine partagé de Mailo) n'autorise pas Brevo, les envois sont
      // rejetés (DMARC). Pour les réactiver : WALK_REQUEST_EMAILS=on dans les variables d'env.
      if (process.env.WALK_REQUEST_EMAILS !== "on") return { success: true };

      const editor =
        process.env.CONTACT_RECIPIENT_EMAIL ?? process.env.BREVO_SENDER_EMAIL!;
      const date = saved!.createdAt.toLocaleString("fr-FR", {
        timeZone: "Europe/Paris",
      });
      const safe = {
        email: escapeForBrevo(input.email),
        startPlace: escapeForBrevo(input.startPlace),
        placeToSee: placeToSee
          ? escapeForBrevo(placeToSee)
          : "<em>non précisé</em>",
      };

      await Promise.allSettled([
        sendMail({
          to: [{ email: editor }],
          subject: `Nouvelle demande de balade n° ${saved!.id}`,
          htmlContent:
            `<p>Nouvelle demande de balade test, reçue le ${date}.</p>` +
            `<ul><li><strong>E-mail :</strong> ${safe.email}</li>` +
            `<li><strong>Point de départ :</strong> ${safe.startPlace}</li>` +
            `<li><strong>Lieu à aller voir :</strong> ${safe.placeToSee}</li>` +
            `<li><strong>Numéro de la demande :</strong> ${saved!.id}</li></ul>` +
            `<p>Consentement donné au moment de l’inscription. Données à supprimer à la fin du test, et au plus tard 12 mois après cette date.</p>`,
          textContent: plain(
            `Nouvelle demande de balade test, reçue le ${date}.\n\n` +
              `E-mail : ${input.email}\nPoint de départ : ${input.startPlace}\n` +
              `Lieu à aller voir : ${placeToSee ?? "non précisé"}\nNuméro de la demande : ${saved!.id}\n\n` +
              `Consentement donné au moment de l’inscription. Données à supprimer à la fin du test, et au plus tard 12 mois après cette date.`,
          ),
        }),
        sendMail({
          to: [{ email: input.email }],
          subject: "Votre demande de balade est bien reçue",
          htmlContent:
            `<p>Bonjour,</p>` +
            `<p>Merci pour votre demande. Nous préparons une balade commentée au départ de : <strong>${safe.startPlace}</strong>.</p>` +
            (placeToSee
              ? `<p>Vous aimeriez aller voir : ${safe.placeToSee}. Nous en tiendrons compte si c’est possible.</p>`
              : "") +
            `<p>Vous recevrez le lien de votre balade par e-mail dès qu’elle sera prête.</p>` +
            `<p>Vos données (e-mail, point de départ, lieu souhaité) servent uniquement à préparer votre balade et à vous l’envoyer. Elles sont conservées jusqu’à la fin du test, et au plus 12 mois. Pour les consulter ou les faire supprimer, il suffit de répondre à cet e-mail.</p>` +
            `<p>À bientôt,<br>Ton quartier se la raconte</p>`,
          textContent: plain(
            `Bonjour,\n\nMerci pour votre demande. Nous préparons une balade commentée au départ de : ${input.startPlace}.\n` +
              (placeToSee
                ? `Vous aimeriez aller voir : ${placeToSee}. Nous en tiendrons compte si c’est possible.\n`
                : "") +
              `\nVous recevrez le lien de votre balade par e-mail dès qu’elle sera prête.\n\n` +
              `Vos données (e-mail, point de départ, lieu souhaité) servent uniquement à préparer votre balade et à vous l’envoyer. Elles sont conservées jusqu’à la fin du test, et au plus 12 mois. Pour les consulter ou les faire supprimer, il suffit de répondre à cet e-mail.\n\n` +
              `À bientôt,\nTon quartier se la raconte`,
          ),
        }),
      ]);

      return { success: true };
    }),
});
