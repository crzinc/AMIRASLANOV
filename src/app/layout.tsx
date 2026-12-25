import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Амир Амирасланов: приложения и сайты",
  description:
    "Студент-мехатроник из Баку. Делаю YoldashMoto, Control Academy и Agon, беру заказы на сайты и приложения.",
  openGraph: {
    title: "Амир Амирасланов: приложения и сайты",
    description: "Мои проекты и заказ сайта для бизнеса в Баку.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
