import { Download } from "lucide-react";

import type { AudioTrack } from "~/lib/walk-audio";

function formatMinutes(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m} min ${String(s).padStart(2, "0")}`;
}

/**
 * Lecteur d'une partie de balade + téléchargement du MP3.
 * Le fichier n'est chargé qu'au clic sur lecture (preload="none") pour ne pas
 * consommer de données mobiles inutilement. Le téléchargement permet l'écoute
 * téléphone en poche, avec le lecteur audio du téléphone.
 */
export function AudioPlayer({ track, label }: { track: AudioTrack; label: string }) {
  return (
    <div className="mb-6 rounded-xl border border-border bg-card p-4">
      <p className="mb-2 text-sm font-semibold">
        Écouter : {label} <span className="font-normal text-muted-foreground">({formatMinutes(track.durationSeconds)})</span>
      </p>
      <audio controls preload="none" src={track.src} className="w-full">
        <a href={track.src}>Télécharger l’audio</a>
      </audio>
      <a
        href={track.src}
        download
        className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Download className="h-4 w-4" aria-hidden />
        Télécharger ({track.sizeMegabytes.toLocaleString("fr-FR")} Mo)
      </a>
    </div>
  );
}
