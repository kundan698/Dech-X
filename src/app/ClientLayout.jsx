"use client";

import { usePathname } from "next/navigation";
import Header from "./Common/Header";
import Footer from "./Common/Footer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();

  const hideHeader =
    pathname === "/login" || pathname==='/customer/login'
   

  const hideFooter =
   
    pathname.startsWith("/account") ||
    pathname === "/Check-Out/checkout" ||  pathname === "/Check-Out/place-order" || pathname === "/payment-method" || pathname === '/track-order' || pathname === '/customer/login'

  return (
    <>
      {!hideHeader && <Header />}
      {children}
      {!hideFooter && <Footer />}
    </>
  );
}