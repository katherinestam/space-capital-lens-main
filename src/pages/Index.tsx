import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhatIsSFIS } from "@/components/WhatIsSFIS";
import { WhySarynSpace } from "@/components/WhySarynSpace";
import { SFISFramework } from "@/components/SFISFramework";
import { SFISEnables } from "@/components/SFISEnables";
import { Audience } from "@/components/Audience";
import { Differentiation } from "@/components/Differentiation";
import { Founders } from "@/components/Founders";
import { AccessCTA } from "@/components/AccessCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background noise-overlay">
      <Header />
      <main>
        <Hero />
        <WhatIsSFIS />
        <WhySarynSpace />
        <SFISFramework />
        <SFISEnables />
        <Audience />
        <Differentiation />
        <Founders />
        <AccessCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
