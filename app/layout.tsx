import type { Metadata } from "next";
import { AuthProvider } from "@/context/auth-context";
import "./globals.css";
import "@/public/font/Vazirmatn/Vazirmatn-font-face.css";
import "@/public/font/iranYekan/css/fontiran.css";

export const metadata: Metadata = {
  title: "کوشا - پلتفرم یادگیری آنلاین",
  description: "پلتفرم آموزشی کوشا برای یادگیری و تدریس آنلاین",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="bg-background">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      </head>
      <body className="font-[iranyekan] antialiased">
        {/* <AuthProvider> */}
        {children}
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
