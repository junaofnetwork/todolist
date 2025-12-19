import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.header_inner}>
                <h1 className={styles.header_logo}>
                    <Link href="/">Cinelista</Link>
                </h1>

                <nav className={styles.nav}>
                    <Link href="/filmes/em-alta" className={styles.nav_link}>
                        Em alta
                    </Link>
                    <Link href="/filmes/populares" className={styles.nav_link}>
                        Populares
                    </Link>
                    <Link href="/filmes/top-filmes" className={styles.nav_link}>
                        Top filmes
                    </Link>
                </nav>

                <div className={styles.controls}>
                    <div className={styles.search}>
                        <label className={styles.visually_hidden} htmlFor="search">
                            Buscar
                        </label>
                        <input
                            id="search"
                            className={styles.search_input}
                            placeholder="Buscar"
                            aria-label="Buscar filmes"
                        />
                    </div>

                    <div className={styles.profile} aria-hidden>
                        <div className={styles.profile_img} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;