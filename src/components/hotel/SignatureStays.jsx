import { useEffect, useRef, useState } from 'react';
import { bedImage, experienceImage, yardImage } from './hotel-images';

const FEATURED_IMG = bedImage;
const OCEAN_IMG = experienceImage;
const GARDEN_IMG = yardImage;

const stays = [
  {
    name: 'The Horizon Suite',
    mood: 'Panoramic ocean views, open-plan living with natural stone.',
    price: 'From €480',
    image: FEATURED_IMG,
    featured: true,
  },
  {
    name: 'Ocean Terrace Room',
    mood: 'A private terrace where mornings begin with the sea.',
    price: 'From €320',
    image: OCEAN_IMG,
  },
  {
    name: 'Garden Retreat',
    mood: 'Secluded courtyard surrounded by olive and fig trees.',
    price: 'From €260',
    image: GARDEN_IMG,
  },
];

function StayCard({ stay, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  if (stay.featured) {
    return (
      <div
        ref={ref}
        className={`col-span-full transition-all duration-[1200ms] ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
          <div className="aspect-[16/9] md:aspect-[21/9]">
            <img
              src={stay.image}
              alt={stay.name}
              className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/50 mb-2">Featured stay</p>
            <h3 className="font-heading text-3xl md:text-5xl font-light text-white mb-3">{stay.name}</h3>
            <p className="font-body text-sm text-white/70 max-w-md mb-4">{stay.mood}</p>
            <div className="flex items-center gap-6">
              <span className="font-body text-sm text-white/50">{stay.price}</span>
              <span className="font-heading text-base italic text-white/80 group-hover:text-white transition-colors duration-500 border-b border-white/20 group-hover:border-white/50 pb-0.5">
                Discover the space
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-[1200ms] ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="group cursor-pointer">
        <div className="overflow-hidden rounded-xl">
          <div className="aspect-[4/3]">
            <img
              src={stay.image}
              alt={stay.name}
              className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            />
          </div>
        </div>
        <div className="pt-6">
          <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground mb-2">{stay.name}</h3>
          <p className="font-body text-sm text-muted-foreground mb-3">{stay.mood}</p>
          <div className="flex items-center justify-between">
            <span className="font-body text-xs text-muted-foreground/70">{stay.price}</span>
            <span className="font-heading text-sm italic text-primary/80 group-hover:text-primary transition-colors duration-500 border-b border-primary/20 group-hover:border-primary/50 pb-0.5">
              Discover the space
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignatureStays() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stays" className="px-6 md:px-10 lg:px-20 py-20 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 md:mb-24 transition-all duration-[1200ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Signature Stays</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight max-w-2xl">
            Each stay is shaped by
            <br />
            <em className="italic">space, light, and intention.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {stays.map((stay, i) => (
            <StayCard key={stay.name} stay={stay} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
