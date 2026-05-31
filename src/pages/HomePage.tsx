import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import Features from "../components/Features";
import MatchingSection from "../components/MatchingSection";
import VirtualFittingRoom from "../components/VirtualFittingRoom";
import ChatPreview from "../components/ChatPreview";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Features />
        <MatchingSection />
        <VirtualFittingRoom />
        <ChatPreview />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
