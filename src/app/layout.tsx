import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmanuel | Full Stack Engineer & AI Solutions Developer",
  description: "Portafolio profesional de Emmanuel. Aplicaciones Full Stack, Next.js, PostgreSQL, Supabase y Emmanuel AI.",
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
