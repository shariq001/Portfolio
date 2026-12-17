import "./globals.css";
import "./portfolio.css";
import "./highlights.css";
import type { Metadata, Viewport } from "next";
import { site, title, description, name, profile, preview } from "../lib/site";
const image = {
  url: preview,
  width: 1200,
  height: 630,
  alt: "Muhammad Shariq, full-stack developer and AI automation specialist, with a three-layer agent architecture illustration",
};
export const metadata: Metadata = {
  metadataBase: site,
  title,
  description,
  authors: [{ name, url: site.href }],
  creator: name,
  alternates: { canonical: site.href },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.href,
    siteName: name,
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large" },
  },
  icons: {
    icon: { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/apple-touch-icon.png",
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060a13",
};
const preferences = `try{if(localStorage.msStudioTheme==="light")document.documentElement.classList.add("light")}catch{}
if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("stop")`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferences }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
