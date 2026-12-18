import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmanuel | Desarrollador de Software Full Stack",
  description: "Portafolio profesional de Emmanuel: desarrollo Full Stack, aplicaciones web, AWS, bases de datos y soluciones digitales.",
  icons: {
    icon: '/emmanuel.jpg',
    apple: '/emmanuel.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
