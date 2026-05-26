import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Instrument_Serif } from "next/font/google";
import { DynamicBackground } from "./components/presentation/DynamicBackground";
import { PresentationHUD } from "./components/presentation/PresentationHUD";
import { PresentationProvider } from "@/hooks/usePresentation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rocket Agência — Apresentação Comercial",
  description:
    "Estruturamos presença digital. Construímos crescimento. Apresentação comercial Rocket — integração de conteúdo, tráfego e conversão.",
  metadataBase: new URL("https://rocketagencia.com.br"),
  openGraph: {
    title: "Rocket Agência — Estrutura digital",
    description:
      "Estruturamos presença digital. Construímos crescimento.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable} ${instrumentSerif.variable}`}>
      <body className="bg-bg-primary text-text-primary antialiased">
        <PresentationProvider>
          <DynamicBackground />
          <PresentationHUD />
          {children}
        </PresentationProvider>
      </body>
    </html>
  );
}
