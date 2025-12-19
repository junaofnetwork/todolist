import Link from 'next/link';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <Link href="/">✈️ Portal Viagens</Link>
          </div>
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>Início</Link>
            <Link href="/destinos" className={styles.navLink}>Destinos</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2025 Portal Viagens. Todos os direitos reservados.</p>
          <div className={styles.footerLinks}>
            <Link href="/">Sobre</Link>
            <Link href="/">Contato</Link>
            <Link href="/">Política de Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
