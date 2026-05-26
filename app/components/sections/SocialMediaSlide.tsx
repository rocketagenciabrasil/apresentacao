"use client";

import { ProductSlide } from "../presentation/ProductSlide";

const ContentImpact = () => (
  <div className="rounded-[22px] border border-border-subtle bg-bg-card/50 overflow-hidden">
    <p className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary border-b border-border-subtle">
      Impacto de conteúdo consistente
    </p>
    <div className="divide-y divide-border-subtle">
      {[
        { metric: "Alcance orgânico", value: "+65%", note: "com 3 posts/semana vs. irregular" },
        { metric: "Reconhecimento de marca", value: "3×", note: "com identidade visual organizada" },
        { metric: "Engajamento médio", value: "+2×", note: "com copy estratégica vs. genérica" },
      ].map(({ metric, value, note }) => (
        <div key={metric} className="flex items-center gap-3 px-4 py-3">
          <span className="stat-highlight text-xl text-gradient-purple w-12 flex-shrink-0">{value}</span>
          <div>
            <p className="text-[13px] font-medium text-text-primary">{metric}</p>
            <p className="text-[11px] text-text-muted">{note}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export function SocialMediaSlide() {
  return (
    <ProductSlide
      eyebrow="Presença orgânica"
      title="Gestão de Mídias Sociais"
      subtitle="Estrutura contínua de conteúdo para posicionar a marca, construir autoridade e transformar o perfil da empresa em um canal ativo de comunicação e geração de negócios."
      includes={[
        "Diagnóstico inicial do perfil e do negócio",
        "Definição de linha editorial e posicionamento",
        "3 posts semanais com copy e organização visual (12–14/mês)",
        "Conteúdos estratégicos: institucional, autoridade e conexão",
        "Stories planejados com foco em proximidade e reforço",
        "Calendário editorial organizado e gerenciado",
        "Publicação e ajustes contínuos do calendário",
        "Análise de métricas e direcionamento de evolução",
      ]}
      notIncludes={[
        "Tráfego pago",
        "Produção de fotos e vídeos",
        "Edição avançada de vídeo",
        "Automações",
        "Atendimento de leads",
        "Criação de site ou landing page",
      ]}
      investment="R$ 600/mês"
      investmentSub="Contrato mensal · operação contínua"
      timeline="Início em 3 a 5 dias úteis"
      timelineLabel="Modelo"
      promise="Estrutura de conteúdo contínua para organizar a comunicação da marca, fortalecer a presença digital e sustentar o crescimento com consistência."
      extraCard={<ContentImpact />}
    />
  );
}
