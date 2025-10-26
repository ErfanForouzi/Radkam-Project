import "./globals.css";
import type { Metadata } from "next";
import NextTopLoader from 'nextjs-toploader';
import { Header } from "./_components/header";
import { Footer } from "./_components/footer";
import { ToastContainer } from 'react-toastify';
import ThemeProvider from "./providers/ThemeProvider";
import { vazirFont, figtree } from "./constants/localFonts";




export const metadata: Metadata = {
  title: "پروژه رادکام",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${figtree.variable} ${vazirFont.variable} dark`}>
      <body
        className={`bg-base-100 text-base-content min-h-screen grid grid-rows-[80px_1fr_]`}
      >
        <ThemeProvider>
          <NextTopLoader showSpinner={false} color="var(--color-error)" />
          <Header />
          <main>
            <ToastContainer />
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
