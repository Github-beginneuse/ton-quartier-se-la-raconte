import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground">
        <p>Ton quartier se la raconte</p>
        <nav aria-label="Informations légales" className="flex gap-4">
          <Link href="/mentions-legales" className="cursor-pointer underline-offset-4 hover:underline">
            Mentions légales
          </Link>
          <Link
            href="/politique-de-confidentialite"
            className="cursor-pointer underline-offset-4 hover:underline"
          >
            Politique de confidentialité
          </Link>
        </nav>
      </div>
    </footer>
  );
}
