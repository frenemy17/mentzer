import type { Metadata } from "next";
import { DM_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "IRON — Lift Tracker",
  description: "Advanced lift tracking for aesthetic peak performance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmMono.variable} ${bebasNeue.variable} font-mono bg-[var(--bg)] text-[var(--text)]`}>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 md:ml-[220px] ml-16 p-4 md:p-8 max-w-[1100px]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
