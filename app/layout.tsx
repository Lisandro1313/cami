import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAMI - Cock And Mix Intelligent",
  description: "Predice sabor, aroma y textura de tus cocteles y comidas antes de hacerlos",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
