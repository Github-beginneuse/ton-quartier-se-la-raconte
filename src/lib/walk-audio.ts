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

// Balades dépubliées le 18/11/2026 (statut « draft » en base), MP3 retirés du site pour l'alléger.
// Les MP3 sont gardés dans C:\DEV\voix-locale\audio\<slug>\. Pour republier : recopier les MP3
// dans public/audio/<slug>/, remettre ces lignes dans WALK_AUDIO, repasser le statut à « published ».
//   "daudet-montluc": aller 655 s 5 Mo, sur-place 239 s 1.8 Mo, retour 525 s 4 Mo
//   "daudet-blandan": aller 824 s 6.6 Mo, sur-place 330 s 2.6 Mo, retour 711 s 5.7 Mo
//   "heliopolis-etoile": aller 973 s 7.8 Mo, sur-place 170 s 1.4 Mo
//   monet: aller 1307 s 10.5 Mo, sur-place 155 s 1.2 Mo
const WALK_AUDIO: Record<string, Partial<Record<AudioPart, AudioTrack>>> = {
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
  "paris-varenne": {
    aller: track("paris-varenne", "1-aller", 858, 6.9),
    "sur-place": track("paris-varenne", "2-sur-place", 117, 0.9),
    retour: track("paris-varenne", "3-retour", 957, 7.7),
  },
  sevres: {
    aller: track("sevres", "1-aller", 792, 6.3),
    "sur-place": track("sevres", "2-sur-place", 38, 0.3),
    retour: track("sevres", "3-retour", 899, 7.2),
  },
  "paris-beaumarchais": {
    aller: track("paris-beaumarchais", "1-aller", 728, 5.8),
    "sur-place": track("paris-beaumarchais", "2-sur-place", 100, 0.8),
    retour: track("paris-beaumarchais", "3-retour", 796, 6.4),
  },
};

export function getWalkAudio(slug: string) {
  return WALK_AUDIO[slug];
}
