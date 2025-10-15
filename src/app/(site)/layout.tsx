"use client";

import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { QuickViewModalProvider } from "../context/QuickViewModalContext";
import { CartModalProvider } from "../context/CartSidebarModalContext";
import { ReduxProvider } from "@/redux/provider";
import QuickViewModal from "@/components/Common/QuickViewModal";
import CartSidebarModal from "@/components/Common/CartSidebarModal";
import { PreviewSliderProvider } from "../context/PreviewSliderContext";
import PreviewSliderModal from "@/components/Common/PreviewSlider";
import { ModalProvider } from "../context/ModalContext";
import { NextIntlClientProvider } from "next-intl";
import { usePathname } from "next/navigation";
import jpMessages from "@/locales/jp.json";
import enMessages from "@/locales/en.json";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ScrollToTop from "@/components/Common/ScrollToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const messagesMap: Record<string, any> = {
  jp: jpMessages,
  en: enMessages,
};
const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "en"; // lấy locale từ url, ví dụ /vi/home

  return (
    <html lang={locale} suppressHydrationWarning={true}>
      <body>
        <NextIntlClientProvider messages={messagesMap[locale]} locale={locale}>
          <QueryClientProvider client={queryClient}>
            <ReduxProvider>
              <ModalProvider>
                <CartModalProvider>
                  <QuickViewModalProvider>
                    <PreviewSliderProvider>
                      {children}
                      <QuickViewModal />
                      <CartSidebarModal />
                      <PreviewSliderModal />
                    </PreviewSliderProvider>
                  </QuickViewModalProvider>
                </CartModalProvider>
              </ModalProvider>
            </ReduxProvider>
            <ScrollToTop />
          </QueryClientProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
