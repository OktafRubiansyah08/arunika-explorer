import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { PhotoAsset } from '../types/expedition';

interface LightboxProps {
  images: PhotoAsset[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const current = images[activeIndex];

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Expedition Image Lightbox"
      className="fixed inset-0 z-[60] bg-[#071C2C]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 animate-page-enter"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.2em] uppercase text-[#D8C5A5] tabular-nums">
          Gallery · {activeIndex + 1} / {images.length}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image lightbox"
          className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#D8C5A5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C5A5]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((activeIndex - 1 + images.length) % images.length)
          }
          aria-label="Previous gallery image"
          className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#071C2C]/80 border border-white/20 text-white hover:bg-white hover:text-[#071C2C] transition-colors cursor-pointer mr-2 sm:mr-6 shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C5A5]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <figure className="flex-1 max-h-[70vh] flex flex-col items-center">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[58vh] w-auto max-w-full object-contain border border-white/10"
          />
          <figcaption className="mt-4 text-center space-y-1 max-w-2xl">
            <p className="text-sm text-[#E8F0F2]">{current.caption}</p>
            <p className="text-xs text-[#D8C5A5]/90 inline-flex items-center gap-1.5 justify-center flex-wrap">
              <span>
                Photo: {current.photographer} · {current.license}
              </span>
              <a
                href={current.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white inline-flex items-center gap-1"
              >
                <span>Wikimedia Commons</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
          aria-label="Next gallery image"
          className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#071C2C]/80 border border-white/20 text-white hover:bg-white hover:text-[#071C2C] transition-colors cursor-pointer ml-2 sm:ml-6 shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C5A5]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        className="flex items-center justify-center gap-3 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => onChangeIndex(idx)}
            aria-label={`Select gallery image ${idx + 1}`}
            className={`w-16 h-12 overflow-hidden border transition-opacity cursor-pointer ${
              idx === activeIndex
                ? 'border-[#D8C5A5] opacity-100'
                : 'border-white/20 opacity-55 hover:opacity-90'
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
