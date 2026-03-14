"use client";

import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { Pricing } from "@/components/sections/Pricing";
import { Portfolio } from "@/components/sections/Portfolio";
import { Team } from "@/components/sections/Team";
import { Blog } from "@/components/sections/Blog";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Newsletter } from "@/components/sections/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { CookieConsent } from "@/components/shared/CookieConsent";
import { ChatBot } from "@/components/chat/ChatBot";

export default function Home() {
  return (
    <>
      {/* Skip to content - Accessibility */}
      <a
        href="#main-content"
        className="fixed left-2 top-2 z-[100] -translate-y-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform focus:translate-y-0"
      >
        Aller au contenu principal
      </a>

      <Header />
      <main id="main-content" role="main">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <HowItWorks />
        <Testimonials />
        <Stats />
        <Pricing />
        <Portfolio />
        <Team />
        <Blog />
        <FAQ />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
      <ChatBot />
    </>
  );
}
