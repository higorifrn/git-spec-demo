import Link from 'next/link';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export function SiteLayout({ children }: Props) {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="site-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1rem 0' }}>
          <Link href="/" className="site-brand">
            My Trips
          </Link>
          <nav>
            <ul className="nav-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/viagens">Viagens</Link>
              </li>
              <li>
                <Link href="/contato">Contato</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="site-content">{children}</main>
      <footer className="site-footer">
        <div className="site-content">
          <p>My Trips — narrativas de viagens pelo Nordeste do Brasil.</p>
        </div>
      </footer>
    </div>
  );
}
