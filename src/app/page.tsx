import Header from '@/components/Header';
import HeroSectionV2 from '@/components/HeroSectionV2';
import ProblemSectionV2 from '@/components/ProblemSectionV2';
import InteractiveDemo from '@/components/InteractiveDemo';
import SolutionSectionV2 from '@/components/SolutionSectionV2';
import ValuePropsSectionV2 from '@/components/ValuePropsSectionV2';
import AccuracyChart from '@/components/AccuracyChart';
import SocialProofSection from '@/components/SocialProofSection';
import ROICalculator from '@/components/ROICalculator';
import CTASectionV2 from '@/components/CTASectionV2';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSectionV2 />
      <ProblemSectionV2 />
      <InteractiveDemo />
      <SolutionSectionV2 />
      <ValuePropsSectionV2 />
      <AccuracyChart />
      <SocialProofSection />
      <ROICalculator />
      <CTASectionV2 />
      <Footer />
    </div>
  );
}
