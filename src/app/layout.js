import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata = {
  title: "Osaka Tours · Kyoto tours for first-time visitors",
  description:
    "Small-group Kyoto tours in English and Spanish for first-time visitors to Japan, starting from Osaka. Join the waitlist.",
  openGraph: {
    title: "Osaka Tours · Kyoto tours for first-time visitors",
    description: "Kyoto tours in English and Spanish, starting from Osaka.",
    images: [
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&h=630&q=70",
    ],
  },
};

export const viewport = {
  themeColor: "#faf6ef",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
