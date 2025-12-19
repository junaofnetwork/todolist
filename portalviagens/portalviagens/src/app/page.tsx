import Link from 'next/link';
import Layout from '@/components/Layout';
import styles from './page.module.css';

export default function Home() {
  return (
    <Layout>
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Bem-vindo ao Portal Viagens</h1>
          <p className={styles.subtitle}>
            Descubra os destinos mais incríveis do mundo e planeje sua próxima aventura
          </p>
          <p className={styles.description}>
            Explore uma seleção curada dos melhores destinos turísticos, com informações detalhadas 
            sobre cada local, incluindo pontos de interesse, melhor época para visitar e muito mais.
          </p>
          <Link href="/destinos" className={styles.ctaButton}>
            Explorar Destinos →
          </Link>
        </div>
        <div className={styles.heroImage}>
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=400&fit=crop" 
            alt="Destinos de viagem"
          />
        </div>
      </div>

      <section className={styles.featuresSection}>
        <h2>Por que escolher Portal Viagens?</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🌍</div>
            <h3>Destinos Mundiais</h3>
            <p>Acesso a informações sobre os destinos mais populares do mundo</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📋</div>
            <h3>Detalhes Completos</h3>
            <p>Informações abrangentes incluindo pontos de interesse e melhor época para visitar</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💡</div>
            <h3>Fácil Navegação</h3>
            <p>Interface intuitiva para explorar e descobrir novos lugares</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🎯</div>
            <h3>Planejamento</h3>
            <p>Informações práticas para ajudá-lo a planejar sua viagem perfeita</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
