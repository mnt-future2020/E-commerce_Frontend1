import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import BrandsSection from "@/components/BrandsSection";
import SmartphonesSection from "@/components/SmartphonesSection";
import VRExperienceSection from "@/components/VRExperienceSection";
import FurnitureSection from "@/components/FurnitureSection";
import BlackFridayBanner from "@/components/BlackFridayBanner";
import AudioProductsSection from "@/components/AudioProductsSection";
import GamingCashbackBanner from "@/components/GamingCashbackBanner";
import WatchesSection from "@/components/WatchesSection";
import KidsSection from "@/components/KidsSection";
import DigitalProductsSection from "@/components/DigitalProductsSection";
import WomensFashionSection from "@/components/WomensFashionSection";
import MobileAppSection from "@/components/MobileAppSection";
import LiveChatWidget from "@/components/LiveChatWidget";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <CategorySection />

      <main>
        <Hero />
        <BrandsSection />
        <SmartphonesSection />
        <GamingCashbackBanner />
        <WatchesSection />
        <VRExperienceSection />
        <FurnitureSection />
        <BlackFridayBanner />
        <AudioProductsSection />
        <WomensFashionSection />
        <DigitalProductsSection />
        <KidsSection />
      </main>
      <MobileAppSection />
      <Footer />
      <LiveChatWidget />
    </div>
  );
}
