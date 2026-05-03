import { useEffect, useRef, useState } from 'react';
import { yardImage } from './hotel-images';

const EXPERIENCE_IMG = yardImage;

const blocks = [
  {
    title: 'Privacy',
    text: 'Spaces designed for solitude. No corridors, no crowds-just the unhurried rhythm of your own time.',
  },
  {
    title: 'Architecture',
    text: 'Every detail is considered. Natural stone, open sightlines, and rooms that breathe with the landscape.',
  },
  {
    title: 'Service',
    text: 'Attentive but invisible. We anticipate rather than interrupt, leaving you free to simply be.',
  },
  {
    title: 'Direct Booking',
    text: 'Book with us directly for the best available rate, complimentary upgrades, and a personal welcome.',
  },
];

function ExperienceBlock({ block, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[1200ms] ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="w-8 h-px bg-primary/30 mb-6" />
      <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground mb-4 italic">{block.title}</h3>
      <p className="font-body text-sm leading-relaxed text-muted-foreground max-w-sm">{block.text}</p>
    </div>
  );
}

export default function TheExperience() {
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
    <section id="experience" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        <div
          ref={ref}
          className={`mb-16 md:mb-24 transition-all duration-[1200ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">The Experience</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight">
            A Different Kind of Stay
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Image side */}
          <div className="relative overflow-hidden rounded-2xl order-2 lg:order-1">
            <div className="aspect-[3/4]">
              <img
                src={EXPERIENCE_IMG}
                alt="Private garden courtyard at the hotel"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text blocks */}
          <div className="space-y-12 md:space-y-16 order-1 lg:order-2 lg:pt-8">
            {blocks.map((block, i) => (
              <ExperienceBlock key={block.title} block={block} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
