// app/page.tsx
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import VehicleListings from "@/components/home/VehicleListings";
import StatsSection from "@/components/home/StatsSection";
import NewsSection from "@/components/home/NewsSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Navbar />
      <HeroSection />
      <VehicleListings />
      <StatsSection />
      <NewsSection />
      <Footer />
    </main>
  );
}