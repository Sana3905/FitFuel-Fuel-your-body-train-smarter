import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "FitFuel — Fitness & Nutrition",
  description: "AI-powered nutrition and interactive training.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="min-h-screen bg-[#faf9fc] text-[#173f65] antialiased"
        style={{ fontFamily: "system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
        suppressHydrationWarning
      >
        <noscript>
          <div style={{ padding: 24, fontFamily: "system-ui", textAlign: "center" }}>
            FitFuel needs JavaScript enabled. Please turn it on and reload.
          </div>
        </noscript>
        <Providers>
          <Navbar />
          <main className="min-h-0">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
