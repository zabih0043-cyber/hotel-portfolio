import { useEffect, useState } from 'react';
import { experienceImage } from './hotel-images';

const HERO_IMAGE = experienceImage;

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Luxury coastal hotel exterior with pool and sea view"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        {/* Warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <div
          className={`transition-all duration-[2000ms] ease-out ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-wide max-w-2xl">
            Where stillness
            <br />
            <em className="font-light italic">meets the sea.</em>
          </h1>
          <p className="mt-6 font-body text-base md:text-lg text-white/70 font-light tracking-wide max-w-md">
            A private coastal retreat designed for quiet luxury.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#reservation"
              className="inline-flex items-center justify-center font-body text-sm tracking-widest uppercase bg-white/90 text-black px-8 py-4 rounded-full hover:bg-white transition-all duration-500 backdrop-blur-sm"
            >
              Book your stay
            </a>
            <a
              href="#stays"
              className="inline-flex items-center justify-center font-body text-sm tracking-widest uppercase border border-white/30 text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-500 backdrop-blur-sm"
            >
              Explore stays
            </a>
          </div>
        </div>
      </div>

      {/* Horizon line decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
}
