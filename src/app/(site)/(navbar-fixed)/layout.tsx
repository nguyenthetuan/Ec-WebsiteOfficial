"use client";

import Notify from "@/components/Common/Notify";
import ScrollToTop from "@/components/Common/ScrollToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { RootState } from "@/lib/store";
import { setNotifyMessage } from "@/lib/store/notifySlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Layout({ children }) {
  const { notifyMessage, severity } = useSelector(
    (state: RootState) => state.notify
  );

  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setNotifyMessage({ notifyMessage: "", severity: "info" }));
    }, 3000);
    return () => clearTimeout(timer);
  }, [useSelector((state: RootState) => state.notify.notifyMessage)]);

  return (
    <div className="flex flex-col min-h-screen">
      <Notify
        open={notifyMessage !== ""}
        message={notifyMessage}
        severity={severity}
      />
      <Header />
      <main className="flex-1 bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
        {children}
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}
