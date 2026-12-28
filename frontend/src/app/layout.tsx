import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { RouteScroll } from "@/components/RouteScroll";

const themeScript = `(function(){try{var stored=window.localStorage.getItem("centryx-theme");document.documentElement.dataset.theme=stored==="light"||stored==="dark"?stored:"dark";}catch(error){document.documentElement.dataset.theme="dark";}})();`;

export const metadata: Metadata = {
  title: {
    default: "Centryx — Digital systems built to fit",
    template: "%s | Centryx",
  },
  description:
    "Centryx is a full-service IT studio in Noida and Los Angeles. We design, build and look after websites, platforms, e-commerce stores and mobile apps.",
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png" }],
  },
  openGraph: {
    title: "Centryx — Digital systems built to fit",
    description:
      "A full-service IT studio in Noida and Los Angeles. Websites, CMS platforms, e-commerce, mobile apps, SEO and maintenance under one roof.",
    type: "website",
    siteName: "Centryx",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Centryx — Digital systems built to fit",
    description:
      "A full-service IT studio in Noida and Los Angeles. Websites, CMS platforms, e-commerce, mobile apps, SEO and maintenance under one roof.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/satoshi/Satoshi-Regular.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/satoshi/Satoshi-Bold.woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-page"
        >
          Skip to content
        </a>
        <div className="flex min-h-svh flex-col bg-page">
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <CustomCursor />
        <RouteScroll />
      </body>
    </html>
  );
}
