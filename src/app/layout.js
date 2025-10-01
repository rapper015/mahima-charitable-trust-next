import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Mahima Charitable Trust",
  description: "Official website of Mahima Charitable Trust. Dedicated to serving the community through charitable activities, social welfare programs, and helping those in need across Belur and surrounding areas.",
  keywords: [
    "Mahima Charitable Trust",
    "Charitable Trust Belur",
    "Social welfare",
    "Community service",
    "Charity work",
    "Helping the needy",
    "Trust activities",
    "Belur charity"
  ],
  authors: [{ name: "Mahima Charitable Trust" }],
  creator: "Mahima Charitable Trust",
  openGraph: {
    title: "Mahima Charitable Trust",
    description: "Join us in making a difference in the community through charitable activities and social welfare programs under Mahima Charitable Trust.",
    url: "https://yourwebsite.com", // Replace with your actual URL
    siteName: "Mahima Charitable Trust",
    locale: "en_IN",
    type: "website",
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"/>
            <link rel="manifest" href="/site.webmanifest"></link>
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        <Toaster
          gutter={4}
          toastOptions={{
            duration: 2000,
            className: "text-sm p-0",
          }}
        />
      </body>
    </html>
  );
}
