"use client";

import { ProductSlide } from "../presentation/ProductSlide";

export function BrandingSlide() {
  return (
    <ProductSlide
      eyebrow="Base visual da marca"
      title="Identidade Visual"
      subtitle="Organização visual básica e profissional da marca para que ela seja apresentada de forma consistente em sites, páginas, campanhas e redes sociais."
      includes={[
        "Logo principal desenvolvida",
        "Variação simples (horizontal ou reduzida)",
        "Paleta de cores definida",
        "Tipografia básica aplicada",
        "Aplicação visual (mockup ou exemplo de uso)",
        "Guia básico de uso da identidade (mini manual)",
        "Estudo de concorrência e referências",
      ]}
      notIncludes={[
        "Branding estratégico completo",
        "Estudo profundo de marca",
        "Reposicionamento de negócio",
        "Projeto criativo avançado",
        "Produção de fotos e vídeos",
      ]}
      investment="R$ 500 – R$ 700"
      investmentSub="Pré-requisito recomendado para site e tráfego"
      timeline="3 a 5 dias úteis"
      promise="Estruturação visual básica para que o negócio funcione melhor no digital — mais profissionalismo, mais percepção de valor, mais resultado."
    />
  );
}
