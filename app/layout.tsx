import type { Metadata, Viewport } from "next";
import "./globals.css";
import data from "@/data/data.json";

export const metadata: Metadata = {
  title: data.seo.title,
  description: data.seo.description,
  keywords: data.seo.keywords,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: data.seo.ogUrl,
    title: data.seo.title,
    description: data.seo.description,
    images: [
      {
        url: data.seo.ogImage,
        width: 1200,
        height: 630,
        alt: data.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: data.seo.title,
    description: data.seo.description,
    images: [data.seo.ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: data.theme.sageDeep,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <style>{`
          :root {
            --cream: ${data.theme.cream};
            --cream-2: ${data.theme.cream2};
            --cream-3: ${data.theme.cream3};
            --sage: ${data.theme.sage};
            --sage-dark: ${data.theme.sageDark};
            --sage-deep: ${data.theme.sageDeep};
            --sage-light: ${data.theme.sageLight};
            --sage-pale: ${data.theme.sagePale};
            --sage-border: ${data.theme.sageBorder};
            --gold: ${data.theme.gold};
            --gold-light: ${data.theme.goldLight};
            --gold-pale: ${data.theme.goldPale};
            --text-dark: ${data.theme.textDark};
            --text-mid: ${data.theme.textMid};
            --text-light: ${data.theme.textLight};
            --border: ${data.theme.border};
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
