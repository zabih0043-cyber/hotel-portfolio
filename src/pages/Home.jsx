import Navbar from '../components/hotel/Navbar';
import Hero from '../components/hotel/Hero';
import ArrivalLine from '../components/hotel/ArrivalLine';
import ReservationStrip from '../components/hotel/ReservationStrip';
import SignatureStays from '../components/hotel/SignatureStays';
import TheExperience from '../components/hotel/TheExperience';
import ExperiencesByTime from '../components/hotel/ExperiencesByTime';
import Gallery from '../components/hotel/Gallery';
import TrustSection from '../components/hotel/TrustSection';
import FinalCTA from '../components/hotel/FinalCTA';
import Footer from '../components/hotel/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ArrivalLine />
      <ReservationStrip />
      <SignatureStays />
      <TheExperience />
      <ExperiencesByTime />
      <Gallery />
      <TrustSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
