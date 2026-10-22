import data from "./subprocessors.json";

/**
 * Translations for the textual fields of a subprocessor entry. Used when the
 * project is multilingual (i18n added via /add-i18n). The privacy policy page
 * picks `entry.i18n[locale]` for each field, falling back to the root value
 * (French by default) when no translation exists for the active locale.
 */
export type SubprocessorTranslation = {
  purpose?: string;
  dataTypes?: string[];
  retention?: string;
  legalBasis?: string;
  transferMechanism?: string;
};

export type Subprocessor = {
  key: string;
  name: string;
  address: string;
  country: string;
  purpose: string;
  dataTypes: string[];
  retention: string;
  legalBasis: string;
  isEUResident: boolean;
  transferMechanism: string | null;
  privacyUrl: string;
  dpaUrl?: string;
  requiresConsent?: boolean;
  /** Sous-traitant sans trace dans le code (DNS, relais d'emails...) : declare
   *  a la main, l'audit ne doit jamais proposer de le retirer. */
  manuallyDeclared?: boolean;
  /** Fiche propre au projet (hors catalogue), documentee apres /rgpd-audit. */
  custom?: boolean;
  /** Les signes qui trahissent ce service dans le projet : l'audit le reconnait. */
  detect?: { deps?: string[]; depPrefixes?: string[]; env?: string[]; envPrefixes?: string[]; hosts?: string[]; code?: string[]; files?: string[] };
  /** Les pages officielles du fournisseur d'ou viennent les faits de la fiche. */
  sources?: string[];
  /** Date de verification de ces faits (AAAA-MM-JJ). */
  checkedAt?: string;
  i18n?: Record<string, SubprocessorTranslation>;
};

export const SUBPROCESSORS: Subprocessor[] = data;
