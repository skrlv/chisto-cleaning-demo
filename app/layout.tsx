import Script from "next/script";
import { sitePath } from "@/lib/paths";
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Чисто | Чистый дом, свободный день",
  description:
    "Демонстрационный сайт сервиса уборки квартир. Рассчитайте стоимость, создайте демо-заявку и посмотрите её в кабинете.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" data-type="service">
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <link rel="stylesheet" href={sitePath("/fonts/onest/display.css")} />
        <link rel="stylesheet" href={sitePath("/studio/scene.css")} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Перейти к содержимому
        </a>
        {children}
        <Script type="module" src={sitePath("/studio/scene.js")} strategy="afterInteractive" />
      </body>
    </html>
  );
}
