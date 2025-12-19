import Layout from '@/components/Layout';
import CardDestino from '@/components/CardDestino';
import { destinations } from '@/data/destinations';
import styles from './page.module.css';

export default function DestinosPage() {
  return (
    <Layout>
      <div className={styles.container}>
        <h1 className={styles.title}>Nossos Destinos</h1>
        <p className={styles.subtitle}>
          Explore os melhores destinos turísticos do mundo e encontre sua próxima aventura
        </p>
        
        <div className={styles.grid}>
          {destinations.map((destination) => (
            <CardDestino key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
