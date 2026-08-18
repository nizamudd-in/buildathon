import { useCallback, useRef, useState } from "react";
import IntroSequence from "../components/IntroSequence/IntroSequence";
import PageGrain from "../components/global/PageGrain";
import PlaceholderNotice from "../components/global/PlaceholderNotice";
import Navigation from "../components/navigation/Navigation";
import HeroSection from "../components/hero/HeroSection";
import MissionSection from "../sections/Mission/MissionSection";
import PowersSection from "../sections/Powers/PowersSection";
import Earth001Section from "../sections/Earth001/Earth001Section";
import TimelineSection from "../sections/Timeline/TimelineSection";
import PrizesSection from "../sections/Prizes/PrizesSection";
import FinalCTASection from "../sections/FinalCTA/FinalCTASection";
import Footer from "../components/global/Footer";
import { usePlaceholderAction } from "../hooks/usePlaceholderAction";

export default function HomePage() {
  const [heroReady, setHeroReady] = useState(false);
  const [navReady, setNavReady] = useState(false);
  const { message, trigger } = usePlaceholderAction();

  // Shared with IntroSequence, which animates these directly as part of the
  // video→Hero cinematic transition, before HeroSection's own entrance ever runs.
  const heroSectionRef = useRef(null);
  const heroBackgroundRef = useRef(null);

  const handleHeroReady = useCallback(() => setHeroReady(true), []);
  const handleNavReveal = useCallback(() => setNavReady(true), []);

  return (
    <>
      <IntroSequence
        heroSectionRef={heroSectionRef}
        heroBackgroundRef={heroBackgroundRef}
        onHeroReady={handleHeroReady}
      />
      <PageGrain />
      <Navigation ready={navReady} onPlaceholderAction={trigger} />

      <main>
        <HeroSection
          sectionRef={heroSectionRef}
          backgroundRef={heroBackgroundRef}
          ready={heroReady}
          onPlaceholderAction={trigger}
          onNavReveal={handleNavReveal}
        />
        <MissionSection onPlaceholderAction={trigger} />
        <PowersSection onPlaceholderAction={trigger} />
        <Earth001Section onPlaceholderAction={trigger} />
        <TimelineSection onPlaceholderAction={trigger} />
        <PrizesSection onPlaceholderAction={trigger} />
        <FinalCTASection onPlaceholderAction={trigger} />
      </main>

      <Footer />

      <PlaceholderNotice message={message} />
    </>
  );
}
