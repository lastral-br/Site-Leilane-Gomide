import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://leilanegomidepsi.pages.dev"),
  title: "Leilane Gomide | Psicóloga em João Pessoa e Online",
  description: "Psicoterapia online e presencial no Eco Business Center, em João Pessoa. Escuta profunda, ética e humanizada.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Leilane Gomide | Psicóloga Clínica",
    description: "Psicoterapia online e presencial no Eco Business Center, em João Pessoa. Escuta profunda, ética e humanizada.",
    url: "https://leilanegomidepsi.pages.dev",
    siteName: "Leilane Gomide | Psicóloga Clínica",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Leilane Gomide · Psicóloga Clínica · CRP 13/4431",
      },
      {
        url: "/og-square.png",
        width: 1080,
        height: 1080,
        alt: "LG · Leilane Gomide Psicóloga Clínica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leilane Gomide | Psicóloga Clínica",
    description: "Psicoterapia online e presencial em João Pessoa. Escuta profunda, ética e humanizada.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fcf7ef",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
