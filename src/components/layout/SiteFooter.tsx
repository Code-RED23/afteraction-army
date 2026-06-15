import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>&copy; {new Date().getFullYear()} GradComp. Crowdsourced data, shared anonymously.</p>
        <nav className="flex items-center gap-4">
          <Link href="/browse" className="hover:text-foreground">
            Browse salaries
          </Link>
          <Link href="/submit" className="hover:text-foreground">
            Submit your data
          </Link>
          <Link href="/compare" className="hover:text-foreground">
            Compare schools
          </Link>
        </nav>
      </div>
    </footer>
  );
}
