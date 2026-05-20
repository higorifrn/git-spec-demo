import { Photo } from '../data/trips';

type Props = {
  photos: Photo[];
};

export function PhotoGallery({ photos }: Props) {
  if (photos.length === 0) {
    return <p>Esta viagem ainda não possui fotos publicadas.</p>;
  }

  return (
    <section className="gallery">
      {photos.sort((a, b) => a.order - b.order).map((photo) => (
        <article key={photo.id} className="gallery-card">
          <img src={photo.imageUrl} alt={photo.caption} />
          <div className="gallery-card-body">
            <p className="gallery-card-caption">{photo.caption}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
