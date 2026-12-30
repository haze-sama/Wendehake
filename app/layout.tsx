import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wendehake.vercel.app"),
  title: "Victor Wendehake | Ingeniería Digital, Diseño de Producto y Estrategia de Marca",
  description:
    "Victor Wendehake, desarrollador web en Bogotá. Desarrollo web, diseño UI/UX y producción visual.",
  keywords: [
    "desarrollo web bogota",
    "consultor UI UX",
    "ingenieria frontend nextjs",
    "diseño de producto digital",
    "branding y produccion audiovisual",
  ],
  authors: [{ name: "Victor Wendehake" }],
  openGraph: {
    type: "website",
    url: "https://wendehake.vercel.app",
    title: "Victor Wendehake | Ingeniería Digital y Diseño de Producto",
    description:
      "Desarrollo web, diseño UI/UX y producción visual desde Bogotá.",
    images: [
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-obsidian antialiased">{children}</body>
    </html>
  );
}
