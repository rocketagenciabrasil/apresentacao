import { Slide } from "./components/presentation/Slide";
import { Hero } from "./components/sections/Hero";
import { Problem } from "./components/sections/Problem";
import { Solution } from "./components/sections/Solution";
import { LandingPageSlide } from "./components/sections/LandingPageSlide";
import { SocialMediaSlide } from "./components/sections/SocialMediaSlide";
import { PaidTrafficSlide } from "./components/sections/PaidTrafficSlide";
import { ComboSlide } from "./components/sections/ComboSlide";
import { GoogleBusinessSlide } from "./components/sections/GoogleBusinessSlide";
import { BrandingSlide } from "./components/sections/BrandingSlide";
import { FullFunnelSlide } from "./components/sections/FullFunnelSlide";
import { Differentiators } from "./components/sections/Differentiators";
import { Results } from "./components/sections/Results";
import { Close } from "./components/sections/Close";

export default function HomePage() {
  return (
    <main id="presentation-container">
      {/* ── Introdução ── */}
      <Slide id="abertura" index={1}>
        <Hero />
      </Slide>

      <Slide id="diagnostico" index={2}>
        <Problem />
      </Slide>

      <Slide id="metodo" index={3}>
        <Solution />
      </Slide>

      {/* ── Produtos ── */}
      <Slide id="landing-page" index={4}>
        <LandingPageSlide />
      </Slide>

      <Slide id="midias-sociais" index={5}>
        <SocialMediaSlide />
      </Slide>

      <Slide id="trafego-pago" index={6}>
        <PaidTrafficSlide />
      </Slide>

      <Slide id="combo" index={7}>
        <ComboSlide />
      </Slide>

      <Slide id="google-negocio" index={8}>
        <GoogleBusinessSlide />
      </Slide>

      <Slide id="identidade-visual" index={9}>
        <BrandingSlide />
      </Slide>

      <Slide id="funil-completo" index={10}>
        <FullFunnelSlide />
      </Slide>

      {/* ── Fechamento ── */}
      <Slide id="diferenciais" index={11}>
        <Differentiators />
      </Slide>

      <Slide id="resultado" index={12}>
        <Results />
      </Slide>

      <Slide id="fechamento" index={13}>
        <Close />
      </Slide>
    </main>
  );
}
