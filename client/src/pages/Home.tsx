import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import WhoSection from "@/components/sections/WhoSection";
import MasterSection from "@/components/sections/MasterSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CurriculumSection from "@/components/sections/CurriculumSection";
import ToolStackSection from "@/components/sections/ToolStackSection";
import B2BSection from "@/components/sections/B2BSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";
import SectionScrollNav from "@/components/SectionScrollNav";
import Dawnline from "@/components/Dawnline";
import FloatingFilmCTA from "@/components/FloatingFilmCTA";

export default function Home() {
  return (
    // Outer shell: very dark navy gutter fills the viewport
    <div
      className="home-page min-h-screen"
      style={{ background: "var(--lab-fill-0bfb3bf2)" }}
    >
      {/* Boxed inner frame: centered, max-width, with subtle border */}
      <div
        className="mx-auto w-full relative"
        style={{
          maxWidth: "1100px",
          background: "var(--lab-fill-500c10eb)",
          boxShadow: "0 0 0 1px var(--lab-shadow-2ba7caa9), 0 0 80px var(--lab-shadow-52cd2a43)",
          minHeight: "100vh",
        }}
      >
        <div
          className="blueprint-grid"
          style={{
            backgroundAttachment: "local",
            minHeight: "100vh",
          }}
        >
          <Navbar />
          <div id="hero"><HeroSection /></div>
          <Dawnline index="01" label="Operating Model" state="ACTIVE" />
          <AboutSection />
          <Dawnline index="02" label="Operator Profile" state="READY" />
          <WhoSection />
          <Dawnline index="03" label="Capability Stack" state="READY" />
          <MasterSection />
          <Dawnline index="04" label="Weekly Rhythm" state="SCHEDULED" />
          <HowItWorksSection />
          <Dawnline index="05" label="Training Sequence" state="SCHEDULED" />
          <CurriculumSection />
          <Dawnline index="06" label="Tool Systems" state="ACTIVE" />
          <ToolStackSection />
          <Dawnline index="07" label="Leverage Path" state="READY" warm />
          <B2BSection />
          <Dawnline index="08" label="Launch Protocol" state="COMPLETE" warm />
          <CTASection />
          <Footer />
        </div>
      </div>
      {/* Fixed utilities live outside the boxed canvas. */}
      <SectionScrollNav />
      <FloatingFilmCTA />
    </div>
  );
}
