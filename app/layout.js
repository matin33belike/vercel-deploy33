import { Barlow_Condensed, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const text = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-text",
});

export const metadata = {
  title: "Contagem para o fim do semestre",
  description: "Quanto tempo falta para o semestre acabar em 15/12.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
