import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  bedImage,
  breakfastImage,
  poolsideCalmImage,
  privateDiningImage,
  restorativeRitualsImage,
  yardImage,
} from './hotel-images';

const images = [
  { src: bedImage, alt: 'Ocean-view suite bedroom', span: 'col-span-2 row-span-2' },
  { src: breakfastImage, alt: 'Breakfast service', span: 'row-span-2' },
  { src: poolsideCalmImage, alt: 'Infinity pool by the sea', span: 'col-span-2' },
  { src: privateDiningImage, alt: 'Private dining table at sunset', span: '' },
  { src: yardImage, alt: 'Private garden courtyard', span: 'col-span-2' },
  { src: restorativeRitualsImage, alt: 'Restorative bath ritual', span: '' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  const navigate = (dir) => {
    setLightbox((prev) => {
      const next = prev + dir;
      if (next < 0) return images.length - 1;
      if (next >= images.length) return 0;
      return next;
    });
  };

  return (
    <section id="gallery" className="px-6 md:px-10 lg:px-20 py-20 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div
          ref={sectionRef}
          className={`mb-16 md:mb-24 transition-all duration-[1200ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Gallery</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight">
            <em className="italic">Visual immersion.</em>
          </h2>
        </div>

        {/* Magazine-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[250px] gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${img.span}`}
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="font-heading text-base italic text-foreground/70 hover:text-foreground transition-colors duration-500 border-b border-foreground/20 hover:border-foreground/50 pb-0.5">
            View full gallery
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center animate-fade-in">
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>

          <button
            onClick={() => navigate(-1)}
            className="absolute left-4 md:left-8 text-white/40 hover:text-white transition-colors p-2"
            aria-label="Previous image"
          >
            <ChevronLeft size={36} />
          </button>

          <div className="max-w-5xl max-h-[85vh] px-16">
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>

          <button
            onClick={() => navigate(1)}
            className="absolute right-4 md:right-8 text-white/40 hover:text-white transition-colors p-2"
            aria-label="Next image"
          >
            <ChevronRight size={36} />
          </button>

          <div className="absolute bottom-6 left-0 right-0 text-center">
            <span className="font-body text-xs text-white/40 tracking-widest">
              {lightbox + 1} / {images.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
