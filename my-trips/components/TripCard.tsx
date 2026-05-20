import Link from 'next/link';
import { Trip } from '../data/trips';

type Props = {
  trip: Trip;
};

export function TripCard({ trip }: Props) {
  return (
    <article className="trip-card">
      <img src={trip.coverImage} alt={trip.title} />
      <div className="trip-card-content">
        <h3 className="trip-card-title">{trip.title}</h3>
        <p className="trip-card-summary">{trip.summary}</p>
        <p style={{ marginTop: '0.75rem', color: '#64748b', fontSize: '0.95rem' }}>{trip.location}</p>
        <Link href={`/viagens/${trip.slug}`} className="button-secondary" style={{ marginTop: '1rem' }}>
          Ver viagem
        </Link>
      </div>
    </article>
  );
}
