import type { Metadata, Viewport } from "next";
import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samyak Jain | Full-Stack Developer, AI Builder & Open-Source Contributor",
  description:
    "Interactive developer portfolio of Samyak Jain (Newton School of Technology): live websites, full-stack & AI skills, GitHub repositories, and hackathon participation.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#110720",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-[#110720] text-white selection:bg-purple-600/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
