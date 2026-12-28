import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://yeasinm.vercel.app";
const DESCRIPTION =
  "Yeasin Mehadhi builds and tests machine learning systems. Projects include a small language model security study, missing-view fusion research and offline Android software.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Yeasin Mehadhi | Machine learning and security",
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Yeasin Mehadhi",
    title: "Yeasin Mehadhi | Machine learning and security",
    description: DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Yeasin Mehadhi: I build small ML systems and test where they break.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yeasin Mehadhi | Machine learning and security",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
