/**
 * Versions audio des balades, fabriquées hors du site (voix de synthèse locale,
 * C:\DEV\voix-locale\fabriquer_audio.py) puis copiées dans public/audio/<slug>/.
 *
 * Stockage provisoire dans le site : à migrer vers le stockage de fichiers
 * (Cloudflare R2) après 5 à 10 balades, pour ne pas alourdir le dépôt Git.
 */

export type AudioPart = "aller" | "sur-place" | "retour";

export interface AudioTrack {
  src: string;
  /** Durée en secondes, affichée avant le chargement du fichier. */
  durationSeconds: number;
  sizeMegabytes: number;
}

const track = (slug: string, file: string, durationSeconds: number, sizeMegabytes: number): AudioTrack => ({
  src: `/audio/${slug}/${slug}-${file}.mp3`,
  durationSeconds,
  sizeMegabytes,
});

const WALK_AUDIO: Record<string, Partial<Record<AudioPart, AudioTrack>>> = {
  "daudet-montluc": {
    aller: track("daudet-montluc", "1-aller", 655, 5),
    "sur-place": track("daudet-montluc", "2-sur-place", 239, 1.8),
    retour: track("daudet-montluc", "3-retour", 525, 4),
  },
  "daudet-blandan": {
    aller: track("daudet-blandan", "1-aller", 824, 6.6),
    "sur-place": track("daudet-blandan", "2-sur-place", 330, 2.6),
    retour: track("daudet-blandan", "3-retour", 711, 5.7),
  },
  "grenoble-sainte-claire": {
    aller: track("grenoble-sainte-claire", "1-aller", 884, 7.1),
    "sur-place": track("grenoble-sainte-claire", "2-sur-place", 227, 1.8),
    retour: track("grenoble-sainte-claire", "3-retour", 617, 4.9),
  },
  "pavillons-sous-bois-la-fourche": {
    aller: track("pavillons-sous-bois-la-fourche", "1-aller", 475, 3.8),
    "sur-place": track("pavillons-sous-bois-la-fourche", "2-sur-place", 180, 1.4),
    retour: track("pavillons-sous-bois-la-fourche", "3-retour", 308, 2.5),
  },
  "heliopolis-etoile": {
    aller: track("heliopolis-etoile", "1-aller", 973, 7.8),
    "sur-place": track("heliopolis-etoile", "2-sur-place", 170, 1.4),
  },
  monet: {
    aller: track("monet", "1-aller", 1307, 10.5),
    "sur-place": track("monet", "2-sur-place", 155, 1.2),
  },
  "colombes-branly": {
    aller: track("colombes-branly", "1-aller", 1094, 8.7),
    "sur-place": track("colombes-branly", "2-sur-place", 118, 0.9),
    retour: track("colombes-branly", "3-retour", 447, 3.6),
  },
  "rueil-napo-jo": {
    aller: track("rueil-napo-jo", "1-aller", 1453, 11.6),
    "sur-place": track("rueil-napo-jo", "2-sur-place", 71, 0.6),
    retour: track("rueil-napo-jo", "3-retour", 1073, 8.6),
  },
  "villeurbanne-grandclement": {
    aller: track("villeurbanne-grandclement", "1-aller", 571, 4.4),
    "sur-place": track("villeurbanne-grandclement", "2-sur-place", 143, 1.1),
    retour: track("villeurbanne-grandclement", "3-retour", 1124, 8.6),
  },
};

export function getWalkAudio(slug: string) {
  return WALK_AUDIO[slug];
}
