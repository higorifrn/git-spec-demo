import Link from 'next/link';
import { Carousel } from '../components/Carousel';
import { SiteLayout } from '../components/SiteLayout';
import { trips } from '../data/trips';

const latestTrip = trips[0];
const carouselTrips = trips.slice(0, 3);

export default function Home() {
  return (
    <SiteLayout>
      <section className="hero">
        <p style={{ color: '#0f172a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Landing Page de Viagens</p>
        <h1>Explore histórias de viagens pelo Nordeste do Brasil.</h1>
        <p style={{ maxWidth: '48rem', color: '#475569' }}>
          Descubra as últimas viagens realizadas, veja fotos e descrições das experiências e entre em contato para saber mais sobre a jornada.
        </p>
      </section>

      <section className="section">
        <h2>Últimas viagens realizadas</h2>
        <Carousel trips={carouselTrips} />
      </section>

      <section className="section">
        <h2>Destaque da última viagem</h2>
        <article className="highlight-card">
          <img src={latestTrip.coverImage} alt={latestTrip.title} />
          <div className="highlight-card-content">
            <h3 className="highlight-card-title">{latestTrip.title}</h3>
            <p className="highlight-card-summary">{latestTrip.summary}</p>
            <p style={{ margin: '0.75rem 0 1rem', color: '#64748b' }}>{latestTrip.location} · {latestTrip.completedDate}</p>
            <Link href={`/viagens/${latestTrip.slug}`} className="button-primary">
              Ver detalhes
            </Link>
          </div>
        </article>
      </section>
    </SiteLayout>
  );
}
