import Link from "next/link";

import { ThemeToggle } from "~/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="cursor-pointer text-base font-semibold tracking-tight">
          Ton quartier se la raconte
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
