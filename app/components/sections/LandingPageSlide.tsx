"use client";

import { ProductSlide } from "../presentation/ProductSlide";

export function LandingPageSlide() {
  return (
    <ProductSlide
      eyebrow="Estrutura de conversão"
      title="Landing Page"
      subtitle="Uma página estratégica criada para apresentar a oferta com clareza, transmitir autoridade e transformar visitantes em oportunidades reais de negócio."
      includes={[
        "Briefing completo e entendimento da oferta",
        "Copy estratégica orientada à conversão",
        "Design responsivo e profissional",
        "Integração com WhatsApp e/ou formulário",
        "Seção de prova social e FAQ",
        "SEO técnico estruturado",
        "Publicação e configuração completa",
        "Estrutura preparada para tráfego pago",
      ]}
      notIncludes={[
        "Branding completo",
        "Produção de fotos e vídeos",
        "Tráfego pago",
        "Múltiplas páginas",
        "E-commerce",
        "Manutenção mensal",
      ]}
      investment="R$ 600 – R$ 1.000"
      investmentSub="Valor único · pagamento antecipado"
      timeline="7 a 10 dias úteis"
      promise="Uma estrutura digital mais preparada para apresentar a oferta, gerar confiança e aumentar as chances de conversão."
    />
  );
}
