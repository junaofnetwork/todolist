import Link from 'next/link';
import { Destination } from '@/data/destinations';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  destination: Destination;
}

export default function CardDestino({ destination }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${destination.id}`}>
      <div className={styles.card}>
        <div className={styles.imageContainer}>
          <img 
            src={destination.image} 
            alt={destination.name}
            className={styles.image}
          />
          <div className={styles.overlay}>
            <span className={styles.viewMore}>Ver Detalhes →</span>
          </div>
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{destination.name}</h3>
          <p className={styles.location}>📍 {destination.location}</p>
          <p className={styles.description}>{destination.description.substring(0, 100)}...</p>
        </div>
      </div>
    </Link>
  );
}
