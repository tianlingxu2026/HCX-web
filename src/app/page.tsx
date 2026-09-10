import { HeroSection } from "@/components/home/hero-section";
import { HomeSections } from "@/components/home/home-sections";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/home/site-nav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <HomeSections />
      </main>
      <SiteFooter />
    </>
  );
}
