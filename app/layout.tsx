import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

const headingFont = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const bodyFont = Lora({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống",
    template: "%s | Nghiên Cứu Học Thuật Công Giáo",
  },
  description:
    "Báo cáo học thuật chuyên sâu về giáo huấn của Giáo hội Công giáo liên quan đến phẩm giá con người và quyền được sống.",
  keywords: [
    "Giáo hội Công giáo",
    "quyền được sống",
    "đạo đức sinh học",
    "thần học sự sống",
    "sinh thái học toàn diện",
    "nghiên cứu học thuật",
  ],
  authors: [{ name: "Nghiên cứu học thuật Công giáo" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "article",
    locale: "vi_VN",
    url: "/",
    title: "Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống",
    description:
      "Báo cáo học thuật chuyên sâu về giáo huấn Công giáo, phẩm giá con người và quyền được sống.",
    siteName: "Nghiên Cứu Học Thuật Công Giáo",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống",
    description:
      "Báo cáo học thuật chuyên sâu về giáo huấn Công giáo, phẩm giá con người và quyền được sống.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>{children}</body>
    </html>
  );
}
