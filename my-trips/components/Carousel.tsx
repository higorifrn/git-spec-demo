import { useState } from 'react';
import { Trip } from '../data/trips';

type Props = {
  trips: Trip[];
};

export function Carousel({ trips }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTrip = trips[activeIndex];

  const next = () => setActiveIndex((prev) => (prev + 1) % trips.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + trips.length) % trips.length);

  return (
    <section className="carousel">
      <div className="carousel-slide">
        <img src={activeTrip.coverImage} alt={activeTrip.title} />
        <div className="carousel-caption">
          <p style={{ margin: 0, color: '#64748b' }}>{activeTrip.location} · {activeTrip.completedDate}</p>
          <h3 style={{ margin: '0.5rem 0 0.75rem' }}>{activeTrip.title}</h3>
          <p style={{ margin: 0 }}>{activeTrip.summary}</p>
        </div>
      </div>
      <div className="carousel-controls">
        <button type="button" className="button-secondary" onClick={prev}>
          Anterior
        </button>
        <button type="button" className="button-primary" onClick={next}>
          Próximo
        </button>
      </div>
    </section>
  );
}
