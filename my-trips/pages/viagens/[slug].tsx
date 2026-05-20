import { useRouter } from 'next/router';
import { SiteLayout } from '../../components/SiteLayout';
import { PhotoGallery } from '../../components/PhotoGallery';
import { trips } from '../../data/trips';

export default function TripPage() {
  const router = useRouter();
  const slugParam = router.query.slug;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
  const trip = slug ? trips.find((item) => item.slug === slug) : undefined;

  if (!trip) {
    return (
      <SiteLayout>
        <section className="hero">
          <h1>Viagem não encontrada</h1>
          <p>Desculpe, não encontramos a viagem solicitada.</p>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="hero">
        <p style={{ color: '#0f172a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Detalhes da viagem</p>
        <h1>{trip.title}</h1>
        <p style={{ color: '#475569', maxWidth: '48rem' }}>{trip.location} · {trip.completedDate}</p>
      </section>

      <article className="highlight-card">
        <img src={trip.coverImage} alt={trip.title} />
        <div className="highlight-card-content">
          <h2 className="highlight-card-title">Sobre a viagem</h2>
          <p className="highlight-card-summary">{trip.description}</p>
        </div>
      </article>

      <section className="section">
        <h2>Galeria de fotos</h2>
        <PhotoGallery photos={trip.gallery} />
      </section>
    </SiteLayout>
  );
}
