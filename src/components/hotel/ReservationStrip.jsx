import { useState } from 'react';
import { CalendarDays, Users, Tag, Search } from 'lucide-react';

export default function ReservationStrip() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [promo, setPromo] = useState('');

  return (
    <section id="reservation" className="px-6 md:px-10 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/60 backdrop-blur-xl border border-border/40 rounded-2xl md:rounded-full shadow-sm shadow-black/[0.03] p-4 md:p-3">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-0">
            {/* Check-in */}
            <div className="flex-1 flex items-center gap-3 px-5 py-3 md:border-r border-border/30">
              <CalendarDays size={18} className="text-primary/60 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-1">
                  Check-in
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex-1 flex items-center gap-3 px-5 py-3 md:border-r border-border/30">
              <CalendarDays size={18} className="text-primary/60 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-1">
                  Check-out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex-1 flex items-center gap-3 px-5 py-3 md:border-r border-border/30">
              <Users size={18} className="text-primary/60 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-1">
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-sm font-body text-foreground focus:outline-none appearance-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Promo */}
            <div className="flex-1 flex items-center gap-3 px-5 py-3">
              <Tag size={18} className="text-primary/60 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-1">
                  Promo code
                </label>
                <input
                  type="text"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="Optional"
                  className="w-full bg-transparent text-sm font-body text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="px-2 py-2">
              <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-foreground text-background font-body text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-foreground/90 transition-all duration-500">
                <Search size={16} />
                <span className="hidden lg:inline">Check availability</span>
                <span className="lg:hidden">Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
