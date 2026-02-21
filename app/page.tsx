"use client"
import Header from "./components/Header";
import HeroSection from "./components/Herosection";
import FeaturesGridSection from "./components/Featuregridsection";
import GetStartedSection from "./components/Getstartedsection";
import FeaturesCarouselSection from "./components/Featurescarouselsection";
import AppPreviewSection from "./components/Apppreviewsection";
import NewsletterSection from "./components/Newslettersection";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div style={{ fontFamily: "'Arial', sans-serif" }}>
      <Header />
      <main>
        <HeroSection />
        <FeaturesGridSection />
        <GetStartedSection />
        <FeaturesCarouselSection />
        <AppPreviewSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
