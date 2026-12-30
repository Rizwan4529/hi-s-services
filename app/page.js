import SmoothScroll from '@/components/SmoothScroll';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
// import Hero from '@/components/HeroDesk'; // the first hero: use this line instead, and remove <LiveSection />
import LiveSection from '@/components/LiveSection';
import Marquee from '@/components/Marquee';
import DeskStage from '@/components/DeskStage';
import WeekMap from '@/components/WeekMap';
import YourCall from '@/components/YourCall';
import Equipment from '@/components/Equipment';
import Steps from '@/components/Steps';
import Questions from '@/components/Questions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <a href="#main" className="fixed left-4 top-[-80px] z-[60] rounded-full bg-ink px-5 py-3 text-white focus:top-4">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <LiveSection />
        <Marquee />
        <DeskStage />
        <WeekMap />
        <YourCall />
        <Equipment />
        <Steps />
        <Questions />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
