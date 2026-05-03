import { useEffect, useRef, useState } from 'react';
import { Star, Wifi, Car, UtensilsCrossed, ShieldCheck, MapPin } from 'lucide-react';

const reviews = [
  {
    text: '"The architecture alone is worth the visit. Every detail felt considered, every space intentionally quiet."',
    author: 'Elena R.',
    location: 'Barcelona',
  },
  {
    text: '"We came for two nights and extended to five. There\'s a stillness here that resets everything."',
    author: 'James & Sarah M.',
    location: 'London',
  },
  {
    text: '"Not a hotel. A state of mind. The most restorative experience we\'ve ever had."',
    author: 'Marco L.',
    location: 'Milan',
  },
];

const amenities = [
  { icon: Wifi, label: 'High-speed WiFi' },
  { icon: Car, label: 'Private parking' },
  { icon: UtensilsCrossed, label: 'Farm-to-table dining' },
  { icon: ShieldCheck, label: 'Flexible cancellation' },
  { icon: MapPin, label: '5 min from old town' },
];

function ReviewCard({ review, index }) {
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
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="flex gap-1 mb-5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} size={14} className="text-primary fill-primary" />
        ))}
      </div>
      <p className="font-heading text-xl md:text-2xl font-light text-foreground leading-relaxed italic mb-6">
        {review.text}
      </p>
      <div>
        <p className="font-body text-sm text-foreground">{review.author}</p>
        <p className="font-body text-xs text-muted-foreground">{review.location}</p>
      </div>
    </div>
  );
}

export default function TrustSection() {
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
    <section className="py-20 md:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Social Proof */}
        <div
          ref={ref}
          className={`mb-20 md:mb-28 transition-all duration-[1200ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Guest Voices</p>
          <div className="flex items-baseline gap-4 mb-2">
            <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground">4.9</h2>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="text-primary fill-primary" />
              ))}
            </div>
          </div>
          <p className="font-body text-sm text-muted-foreground">Based on 240+ verified stays</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-20 md:mb-28">
          {reviews.map((review, i) => (
            <ReviewCard key={review.author} review={review} index={i} />
          ))}
        </div>

        {/* Horizon line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-20 md:mb-28" />

        {/* Practical Assurance */}
        <div>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-10">At a Glance</p>
          <div className="flex flex-wrap gap-6 md:gap-10">
            {amenities.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <div key={amenity.label} className="flex items-center gap-3">
                  <Icon size={18} className="text-primary/60" strokeWidth={1.5} />
                  <span className="font-body text-sm text-muted-foreground">{amenity.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
