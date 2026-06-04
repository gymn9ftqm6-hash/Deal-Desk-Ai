import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "DealDesk AI",
  description: "AI-powered transaction coordination assistant for BC Realtors"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
