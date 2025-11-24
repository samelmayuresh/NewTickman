import { Suspense } from "react";
import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import Script from "next/script";
import Sidebar from "@/components/Sidebar";
import GlobalLoader from "@/components/GlobalLoader";
import StyledComponentsRegistry from "@/lib/registry";
import ClickSpark from "@/components/ClickSpark";
import "./globals.css";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tickman - Neo-Brutalism",
  description: "A neo-brutalist portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4613480934503997"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <body
        className={`${spaceMono.variable} antialiased bg-brand-bg text-brand-text h-screen flex overflow-hidden`}
      >
        <StyledComponentsRegistry>
          <ClickSpark
            sparkColor="#000"
            sparkSize={12}
            sparkRadius={20}
            sparkCount={8}
            duration={400}
            className="flex w-full h-full"
          >
            <Suspense fallback={null}>
              <GlobalLoader />
            </Suspense>

            <div className="z-10 h-full">
              <Sidebar />
            </div>

            <main className="flex-grow overflow-y-auto relative z-10">
              {/* Window Frame Effect */}
              <div className="h-full bg-brand-card border-2 border-brand-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
                {/* Window Controls Decoration */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="w-4 h-4 border-2 border-brand-border bg-brand-accent-yellow shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
                  <div className="w-4 h-4 border-2 border-brand-border bg-brand-accent-purple shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
                </div>

                {children}
              </div>
            </main>
          </ClickSpark>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
