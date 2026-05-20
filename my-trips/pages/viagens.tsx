import { SiteLayout } from '../components/SiteLayout';
import { TripCard } from '../components/TripCard';
import { trips } from '../data/trips';

const sortedTrips = trips;

export default function Viagens() {
  return (
    <SiteLayout>
      <section className="hero">
        <p style={{ color: '#0f172a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Catálogo de viagens</p>
        <h1>Lista de viagens realizadas</h1>
        <p style={{ maxWidth: '48rem', color: '#475569' }}>
          Veja todas as viagens completadas até agora, com imagens e descrições iniciais para cada destino.
        </p>
      </section>
      <section className="trip-grid">
        {sortedTrips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </section>
    </SiteLayout>
  );
}
