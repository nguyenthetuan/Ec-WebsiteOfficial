"use client";

import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { NextIntlClientProvider } from "next-intl";
import { usePathname } from "next/navigation";
import jpMessages from "@/locales/jp.json";
import enMessages from "@/locales/en.json";
import ScrollToTop from "@/components/Common/ScrollToTop";
import { ReduxProvider } from "@/lib/store/provider";

const messagesMap: Record<string, any> = {
  jp: jpMessages,
  en: enMessages,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "en"; // lấy locale từ url, ví dụ /vi/home\

  return (
    <html lang={locale} suppressHydrationWarning={true}>
      <body>
        <NextIntlClientProvider messages={messagesMap[locale]} locale={locale}>
          <ReduxProvider>{children}</ReduxProvider>
          <ScrollToTop />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
