import { useEffect, useRef, useState } from 'react';
import {
  breakfastImage,
  poolsideCalmImage,
  privateDiningImage,
  restorativeRitualsImage,
} from './hotel-images';

const experiences = [
  {
    time: 'Morning',
    title: 'Sunrise Breakfast',
    description: 'Fresh-baked pastries, local honey, and the first light over the water.',
    image: breakfastImage,
  },
  {
    time: 'Afternoon',
    title: 'Poolside Calm',
    description: 'Cool water, warm stone, and nowhere you need to be.',
    image: poolsideCalmImage,
  },
  {
    time: 'Evening',
    title: 'Private Dining',
    description: 'A candlelit table, seasonal plates, and the sound of the sea.',
    image: privateDiningImage,
  },
  {
    time: 'Extended Stay',
    title: 'Restorative Rituals',
    description: 'Herbal baths, guided stillness, and time that belongs to you.',
    image: restorativeRitualsImage,
  },
];

function TimeCard({ exp, index }) {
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

  return (
    <div
      ref={ref}
      className={`group cursor-pointer transition-all duration-[1200ms] ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="overflow-hidden rounded-xl mb-6">
        <div className="aspect-[4/5]">
          <img
            src={exp.image}
            alt={exp.title}
            className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
          />
        </div>
      </div>
      <p className="font-body text-[10px] uppercase tracking-[0.3em] text-primary/60 mb-2">{exp.time}</p>
      <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground mb-2 italic">{exp.title}</h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
    </div>
  );
}

export default function ExperiencesByTime() {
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
    <section className="px-6 md:px-10 lg:px-20 py-20 md:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 md:mb-24 transition-all duration-[1200ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Your Day</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight max-w-2xl">
            A day shaped by
            <br />
            <em className="italic">light and leisure.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {experiences.map((exp, i) => (
            <TimeCard key={exp.time} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
