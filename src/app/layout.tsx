import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { FAQ, SITE, ldScript } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} · ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.creator.name, url: SITE.creator.url }],
  creator: SITE.creator.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} · ${SITE.tagline}`,
    description: "유니클로 관심 상품 할인 알림 · 매주 금요일 할인 모아보기",
    url: "/",
    locale: "ko_KR",
  },
  twitter: { card: "summary_large_image" },
  ...(process.env.NEXT_PUBLIC_NAVER_VERIFICATION
    ? { verification: { other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION } } }
    : {}),
};

// 검색엔진·AI가 "누가 만든 어떤 서비스인지" 알 수 있게
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE.url}/#app`,
      name: SITE.name,
      alternateName: SITE.nameEn,
      url: SITE.url,
      description: SITE.description,
      applicationCategory: "ShoppingApplication",
      operatingSystem: "Web, Discord, Telegram",
      inLanguage: "ko-KR",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
      creator: { "@id": "https://reyfarm.app/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://reyfarm.app/#person",
      name: SITE.creator.fullName,
      alternateName: ["Rey.K", "Daeho Kim"],
      url: SITE.creator.url,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const THEME_SCRIPT = `(function(){try{if(localStorage.getItem("ggul-theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
