import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function FinalCTA() {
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
    <section id="contact" className="py-24 md:py-40 px-6 md:px-10 lg:px-20">
      <div className="max-w-4xl mx-auto text-center">
        <div
          ref={ref}
          className={`transition-all duration-[1500ms] ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="w-12 h-px bg-primary/40 mx-auto mb-12" />

          <p className="font-heading text-xl md:text-2xl italic text-muted-foreground mb-6">
            When you're ready, your stay awaits.
          </p>

          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-light text-foreground mb-10 leading-tight">
            Reserve your
            <br />
            <em className="italic">moment of calm.</em>
          </h2>

          <a
            href="#reservation"
            className="inline-flex items-center justify-center font-body text-sm tracking-widest uppercase bg-foreground text-background px-10 py-5 rounded-full hover:bg-foreground/90 transition-all duration-500"
          >
            Reserve your stay
          </a>

          <div className="mt-20 md:mt-28 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <a href="mailto:hello@pashmoly.com" className="flex items-center gap-3 group">
              <Mail size={16} className="text-primary/50" strokeWidth={1.5} />
              <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                hello@pashmoly.com
              </span>
            </a>
            <a href="tel:+30123456789" className="flex items-center gap-3 group">
              <Phone size={16} className="text-primary/50" strokeWidth={1.5} />
              <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                +30 123 456 789
              </span>
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-primary/50" strokeWidth={1.5} />
              <span className="font-body text-sm text-muted-foreground">
                Coastal Road, Pashmoly Bay
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
