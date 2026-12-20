import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Eche | Creative Developer & Software Engineer", template: "%s | Eche" },
  description: "I'm Eche, a creative developer and software engineer building thoughtful digital experiences, modern web applications, and products that make an impact.",
  applicationName: "Eche",
  authors: [{ name: "Eche" }],
  creator: "Eche",
  keywords: ["Eche", "eche_codes", "Software Engineer", "Creative Developer", "Frontend Developer", "Web Development", "Next.js", "React", "Portfolio"],
  openGraph: {
    title: "Eche — Creative Developer & Software Engineer",
    description: "Exploring ideas and building thoughtful digital experiences through code and creativity.",
    type: "website",
    images: [{ url: "/eche.png", width: 1200, height: 630, alt: "Eche — Creative Developer & Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Eche — Creative Developer & Software Engineer", description: "Exploring ideas and building thoughtful digital experiences through code and creativity.", images: ["/eche.png"] },
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico", apple: "/eche.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
