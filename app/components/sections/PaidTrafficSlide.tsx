"use client";

import { ProductSlide } from "../presentation/ProductSlide";

const PerformanceTable = () => (
  <div className="rounded-[22px] border border-border-subtle bg-bg-card/50 overflow-hidden">
    <p className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary border-b border-border-subtle">
      Gestão profissional vs. sem gestão
    </p>
    <table className="rocket-table w-full">
      <thead>
        <tr>
          <th className="text-left">Métrica</th>
          <th className="text-center">Sem gestão</th>
          <th className="text-center" style={{ color: "var(--accent-bright)" }}>Com Rocket</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>CTR (taxa de clique)</td>
          <td className="text-center muted">~0,5%</td>
          <td className="text-center accent">2% – 3%</td>
        </tr>
        <tr>
          <td>Custo por lead</td>
          <td className="text-center muted">Imprevisível</td>
          <td className="text-center accent">Até 50% menor</td>
        </tr>
        <tr>
          <td>ROAS médio</td>
          <td className="text-center muted">1× – 2×</td>
          <td className="text-center accent">3× – 5×</td>
        </tr>
        <tr>
          <td>Desperdício de budget</td>
          <td className="text-center muted">Alto</td>
          <td className="text-center accent">Eliminado</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export function PaidTrafficSlide() {
  return (
    <ProductSlide
      eyebrow="Aquisição paga"
      title="Gestão de Tráfego Pago"
      subtitle="Estrutura contínua de gestão de anúncios para gerar visibilidade, atrair público qualificado e transformar investimento em mídia em oportunidades reais de venda."
      includes={[
        "Diagnóstico da oferta e definição de estratégia",
        "Criação e estruturação de campanhas",
        "Campanhas Meta Ads e/ou Google Ads",
        "Criação de criativos para anúncios",
        "Definição e segmentação de públicos",
        "Implementação de remarketing (quando aplicável)",
        "Otimização e testes de criativos recorrentes",
        "Monitoramento contínuo e análise de performance",
      ]}
      notIncludes={[
        "Investimento em mídia (budget dos anúncios)",
        "Criação de landing page",
        "Funis complexos",
        "CRM",
        "Gestão de redes sociais",
      ]}
      investment="A partir de R$ 600/mês"
      investmentSub="Valor do budget de mídia é separado"
      timeline="Setup: 2 a 4 dias úteis"
      timelineLabel="Modelo"
      promise="Gestão estruturada para transformar investimento em mídia em crescimento consistente, com otimização contínua e foco em resultado."
      extraCard={<PerformanceTable />}
    />
  );
}
