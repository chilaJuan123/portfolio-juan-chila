import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const SITE_URL = "https://portfolio-juan-chila.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Juan Carlos Chila Rodríguez | Ingeniero de Sistemas",
  description:
    "Portafolio profesional de Juan Carlos Chila Rodríguez. Desarrollo Full-Stack, Ingeniería de Datos, Automatización y Ciberseguridad (PYMETS).",
  openGraph: {
    title: "Juan Carlos Chila Rodríguez | Ingeniero de Sistemas (ES/EN)",
    description:
      "Portafolio profesional y casos de arquitectura en desarrollo Full-Stack, analítica de datos (Python/Polars, SQL) y ciberseguridad (PYMETS).",
    url: SITE_URL,
    siteName: "Portafolio – Juan Carlos Chila",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Juan Carlos Chila Rodríguez | Ingeniero de Sistemas",
    description:
      "Portafolio profesional (ES/EN): Desarrollo Full-Stack, Ingeniería de Datos y Seguridad desde el Diseño.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}