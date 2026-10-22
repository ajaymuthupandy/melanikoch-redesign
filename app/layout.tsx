import type { Metadata, Viewport } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import { siteUrl } from "@/lib/content";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  // Only used for the italic accent lines
  weight: "400",
  style: "italic",
});

const typekitId = process.env.NEXT_PUBLIC_TYPEKIT_ID;

const title = "Melani Koch | Certified Reiki Courses & Feminine Energy Coaching";
const description =
  "Certified Reiki Level 1, 2 & Master courses in Ubud, Bali and online, plus 1:1 Reiki healings and feminine energy coaching with Melani Koch.";
const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Melani Koch smiling on the beach" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Melani Koch",
    locale: "en_US",
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${raleway.variable}`}>
      <head>
        {typekitId && (
          <>
            <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
            <link rel="stylesheet" href={`https://use.typekit.net/${typekitId}.css`} />
          </>
        )}
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
