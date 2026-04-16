import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Features } from "@/components/landing/features";
import { UseCases } from "@/components/landing/use-cases";
import { GPUPricing } from "@/components/landing/gpu-pricing";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <UseCases />
        <GPUPricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
