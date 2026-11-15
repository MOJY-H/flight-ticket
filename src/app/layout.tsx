import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const persianFont = localFont({
  src: "../assets/fonts/IRANSans.ttf",
});

export const metadata: Metadata = {
  title: "Flight-Ticket",
  description: "flight ticket platform for all over the world",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html dir="rtl" lang="fa">
      <body className={persianFont.className}>
        {children}
      </body>
    </html>
  );
}
