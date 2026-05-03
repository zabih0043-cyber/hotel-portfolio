import { useEffect, useRef, useState } from 'react';

export default function ArrivalLine() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-28 md:py-40 px-6">
      <div
        className={`max-w-3xl mx-auto text-center transition-all duration-[1500ms] ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="w-12 h-px bg-primary/40 mx-auto mb-10" />
        <p className="font-heading text-2xl md:text-4xl lg:text-5xl font-light text-foreground leading-relaxed tracking-wide italic">
          Space, light, and privacy-
          <br className="hidden md:block" />
          thoughtfully designed for rest.
        </p>
        <div className="w-12 h-px bg-primary/40 mx-auto mt-10" />
      </div>
    </section>
  );
}
