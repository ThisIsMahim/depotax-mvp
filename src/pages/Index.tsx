import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CelebrationLoop from '@/components/CelebrationLoop';
import KeyServices from '@/components/KeyServices';
import SoftwareTraining from '@/components/SoftwareTraining';
import StartupSection from '@/components/StartupSection';
import BusinessEstablished from '@/components/BusinessEstablished';
import ServicesGrid from '@/components/ServicesGrid';
import WhyChooseUs from '@/components/WhyChooseUs';
import Affiliations from '@/components/Affiliations';
import TeamSection from '@/components/TeamSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  useSmoothScroll();

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <CelebrationLoop />
      <KeyServices />
      <SoftwareTraining />
      <StartupSection />
      <BusinessEstablished />
      <ServicesGrid />
      <WhyChooseUs />
      <Affiliations />
      <TeamSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
