import Layout from '@/components/Layout';
import Link from 'next/link';
import { destinations } from '@/data/destinations';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

interface DestinationDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const { id } = await params;
  const destination = destinations.find((d) => d.id === id);

  if (!destination) {
    notFound();
  }

  return (
    <Layout>
      <div className={styles.container}>
        <Link href="/destinos" className={styles.backLink}>
          ← Voltar para Destinos
        </Link>

        <div className={styles.header}>
          <h1 className={styles.title}>{destination.name}</h1>
          <p className={styles.location}>📍 {destination.location}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img
              src={destination.image}
              alt={destination.name}
              className={styles.image}
            />
          </div>

          <div className={styles.infoGrid}>
            <section className={styles.section}>
              <h2>Sobre o Destino</h2>
              <p className={styles.description}>{destination.description}</p>
            </section>

            <section className={styles.section}>
              <h2>Pontos Turísticos</h2>
              <ul className={styles.highlights}>
                {destination.highlights.map((highlight, index) => (
                  <li key={index} className={styles.highlightItem}>
                    ⭐ {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.infoCard}>
              <h3>Melhor Época para Visitar</h3>
              <p className={styles.infoText}>{destination.bestTime}</p>
            </section>

            <section className={styles.infoCard}>
              <h3>Moeda Local</h3>
              <p className={styles.infoText}>{destination.currency}</p>
            </section>
          </div>
        </div>

        <div className={styles.actionSection}>
          <button className={styles.bookButton}>Planejar Viagem</button>
          <Link href="/destinos" className={styles.secondaryButton}>
            Ver Outros Destinos
          </Link>
        </div>
      </div>
    </Layout>
  );
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    id: destination.id,
  }));
}
