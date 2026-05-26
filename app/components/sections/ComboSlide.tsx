"use client";

import { ProductSlide } from "../presentation/ProductSlide";

const PricingCompare = () => (
  <div className="rounded-[22px] border border-accent-primary/20 bg-accent-primary/[0.04] overflow-hidden">
    <p className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary border-b border-border-subtle">
      Comparativo de investimento
    </p>
    <table className="rocket-table w-full">
      <thead>
        <tr>
          <th className="text-left">Serviço</th>
          <th className="text-center">Separado</th>
          <th className="text-center" style={{ color: "var(--accent-bright)" }}>Combo</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Mídias Sociais</td>
          <td className="text-center muted">R$ 600</td>
          <td className="text-center accent">✓</td>
        </tr>
        <tr>
          <td>Tráfego Pago</td>
          <td className="text-center muted">R$ 600</td>
          <td className="text-center accent">✓</td>
        </tr>
        <tr style={{ borderTop: "1px solid rgba(139,92,246,0.2)" }}>
          <td className="font-semibold text-text-primary">Total/mês</td>
          <td className="text-center line-through text-text-muted">R$ 1.200</td>
          <td className="text-center accent font-bold">R$ 1.000</td>
        </tr>
        <tr>
          <td className="text-text-muted text-xs">Economia</td>
          <td className="text-center text-text-muted">—</td>
          <td className="text-center" style={{ color: "#86efac", fontWeight: 600 }}>R$ 200/mês</td>
        </tr>
      </tbody>
    </table>
    <div className="px-4 py-2 border-t border-border-subtle">
      <p className="text-[11px] text-text-muted">
        → <span style={{ color: "#86efac", fontWeight: 600 }}>R$ 2.400 economizados no ano</span> vs. contratar separado
      </p>
    </div>
  </div>
);

export function ComboSlide() {
  return (
    <ProductSlide
      eyebrow="Operação recorrente completa"
      title="Gestão + Tráfego Pago"
      subtitle="A combinação entre conteúdo e tráfego pago: presença digital ativa, distribuição qualificada e geração de oportunidades de venda em uma operação integrada."
      includes={[
        "Diagnóstico, posicionamento e planejamento estratégico",
        "3 posts semanais com copy e organização visual (12–14/mês)",
        "Conteúdo estruturado para autoridade e conversão",
        "Campanhas Meta Ads e/ou Google Ads",
        "Criação de criativos para anúncios",
        "Testes e otimização contínua de campanhas",
        "Integração entre conteúdo orgânico e campanhas pagas",
        "Análise de desempenho e direcionamento estratégico",
      ]}
      notIncludes={[
        "Investimento em mídia (budget dos anúncios)",
        "Produção de fotos e vídeos profissionais",
        "CRM e automações avançadas",
        "Criação de site ou landing page",
      ]}
      investment="R$ 1.000/mês"
      investmentSub="Budget de mídia é separado e definido pelo cliente"
      timeline="Setup: 3 a 5 dias úteis"
      timelineLabel="Modelo"
      promise="Operação integrada para transformar presença digital em crescimento real — conteúdo e tráfego trabalhando juntos."
      featured
      extraCard={<PricingCompare />}
    />
  );
}
