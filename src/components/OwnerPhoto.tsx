import { useState } from 'react';
import { BRAND, getSiteConfig } from '../data/site';
import { TiltSurface } from './TiltSurface';

interface OwnerPhotoProps {
  priority?: boolean;
  caption?: string;
  reveal?: 'hero' | 'hero-left' | 'left' | 'right' | 'up';
}

export function OwnerPhoto({
  priority = false,
  caption = `${BRAND.owner} — Founder of ${BRAND.name} & ${BRAND.profession}`,
  reveal = 'hero',
}: OwnerPhotoProps) {
  const { ownerPhotoBase, ownerPhotoExt, ownerPhotoFormats } = getSiteConfig();
  const [imageFailed, setImageFailed] = useState(false);

  const showPhoto = Boolean(ownerPhotoBase) && !imageFailed;
  const figureClass =
    reveal === 'hero'
      ? 'photo-figure hero-enter-media'
      : reveal === 'hero-left'
        ? 'photo-figure hero-enter-left'
        : 'photo-figure';
  const revealAttr =
    reveal === 'hero' || reveal === 'hero-left' ? undefined : reveal;

  return (
    <figure className={figureClass} data-reveal={revealAttr}>
      <TiltSurface maxTilt={5} hoverScale={1.015}>
        <div className="photo-frame">
          {showPhoto ? (
            <picture>
              {ownerPhotoFormats.includes('avif') && (
                <source srcSet={`${ownerPhotoBase}.avif`} type="image/avif" />
              )}
              {ownerPhotoFormats.includes('webp') && (
                <source srcSet={`${ownerPhotoBase}.webp`} type="image/webp" />
              )}
              <img
                src={`${ownerPhotoBase}.${ownerPhotoExt}`}
                alt={`${BRAND.owner} - Founder of ${BRAND.name} (Maharashtra Coders) and ${BRAND.profession} in Chhatrapati Sambhajinagar`}
                width={1500}
                height={2000}
                sizes="(max-width: 62rem) 100vw, 440px"
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : 'auto'}
                className="photo-img"
                onError={() => setImageFailed(true)}
              />
            </picture>
          ) : (
            <div
              className="photo-placeholder"
              role="img"
              aria-label={`${BRAND.owner} - Founder of ${BRAND.name} (Maharashtra Coders) and ${BRAND.profession} in Chhatrapati Sambhajinagar`}
            >
              <div>
                <p className="photo-placeholder-title">{BRAND.owner}</p>
                <p className="photo-placeholder-note">{BRAND.profession}</p>
              </div>
              <p className="photo-placeholder-note">
                {BRAND.name} · {BRAND.shortLocation}
              </p>
            </div>
          )}
        </div>
      </TiltSurface>
      <figcaption className="photo-caption">{caption}</figcaption>
    </figure>
  );
}
