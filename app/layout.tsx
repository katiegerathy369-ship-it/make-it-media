import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Make It Media — AI-Powered Marketing & Content Agency",
  description: "We build brands that move. AI-powered marketing, content strategy, and digital presence for businesses ready to grow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
