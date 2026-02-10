import Hero from '../components/Hero';
import ServiceModules from '../components/ServiceModules';
import ProviderGallery from '../components/ProviderGallery';
import AboutSection from '../components/AboutSection';
import CallToAction from '../components/CallToAction';

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceModules />
      <ProviderGallery />
      <AboutSection />
      <CallToAction />
    </>
  );
}