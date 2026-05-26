"use client";

import { ProductSlide } from "../presentation/ProductSlide";

export function GoogleBusinessSlide() {
  return (
    <ProductSlide
      eyebrow="Presença local"
      title="Google Meu Negócio"
      subtitle="Criação ou otimização do perfil no Google para aumentar a visibilidade local, facilitar o contato com clientes e colocar o negócio no mapa — literalmente."
      includes={[
        "Criação ou acesso ao perfil existente",
        "Preenchimento completo das informações",
        "Definição e configuração de categorias",
        "Cadastro de serviços e produtos",
        "Descrição otimizada para busca local",
        "Configuração de contato (WhatsApp, ligação, rota)",
        "Inserção de imagens básicas da empresa",
        "Orientação ao cliente sobre uso e manutenção",
      ]}
      investment="R$ 200 – R$ 400"
      investmentSub="Valor padrão: R$ 300 · 100% antecipado"
      timeline="1 a 3 dias úteis"
      promise="Presença profissional no Google, maior visibilidade local e aumento de oportunidades de contato direto com clientes da região."
    />
  );
}
