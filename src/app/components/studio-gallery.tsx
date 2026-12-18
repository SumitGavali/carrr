import Image from "next/image";

type StudioPhoto = { src: string; alt: string; label: string };

export function StudioGallery({ photos }: { photos: readonly StudioPhoto[] }) {
  return (
    <div className="studio-gallery-grid">
      {photos.map((photo) => (
        <figure className="studio-photo-card" key={photo.src}>
          <div className="studio-photo-frame">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 700px) 90vw, 45vw"
              className="studio-photo"
            />
          </div>
          <figcaption>{photo.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
