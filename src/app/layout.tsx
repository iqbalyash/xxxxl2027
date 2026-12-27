import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title =
  "XXXXL Size 2027 — True 4XL Shirt & Body Fit Calculator | Global Brand Comparison";
const description =
  "Find your exact XXXXL size 2027 using our dual-mode body and plain shirt measurement tool. Compare chest, waist, shoulder, and length specs across global 4XL brands instantly.";

export const metadata: Metadata = {
  metadataBase: new URL("https://xxxxlsize2027.com"),
  title,
  description,
  applicationName: "XXXXL Size 2027",
  keywords: [
    "XXXXL size 2027",
    "4XL shirt fit calculator",
    "pit-to-pit measurement",
    "4XL brand comparison",
    "true 4XL size",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "https://xxxxlsize2027.com",
    siteName: "XXXXL Size 2027",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  verification: {
    google: "MoU7eH9Li5uJ8aOsdG_PfdSQceAyA7FvXhTvKQRxLh0",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WJDVKXTS"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-canvas text-white">
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
