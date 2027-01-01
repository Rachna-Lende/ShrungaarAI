import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function SiteHeader() {
  return (
    <header className="site-head">
      <Link href="/" className="brand">Shrungaar AI</Link>
      <nav aria-label="Main">
        <Link href="/heritage">Bridal heritage</Link>
        <Link href="/stylist">Stylist</Link>
        <Link href="/planner">Planner</Link>
        <Link href="/studio" className="nav-studio">Start styling</Link>
        <Link href="/hi" lang="hi">हिन्दी</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
