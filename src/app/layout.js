import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Context from "./ContextApi/Context";
import SocketProvider from "./SocketProvider";
import ClientLayout from "./ClientLayout";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "Dech-X",
  description: "Dech-X Online Shopping",
};


export default function RootLayout({ children }) {

  return (

    <html lang="en" suppressHydrationWarning>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <SocketProvider>

          <Context>

            <ClientLayout>

              {children}

            </ClientLayout>

          </Context>

        </SocketProvider>


      </body>

    </html>

  );

}