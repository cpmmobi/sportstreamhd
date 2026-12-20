import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { cn } from '@/lib/utils'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

// 独立统计配置：仅在配置了 SportStreamHD 自己的 NEXT_PUBLIC_GA_ID 时加载 GA4，严禁共用主站 ID
const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || '').trim()
const BING_UET_ID = (process.env.NEXT_PUBLIC_BING_UET_ID || '343246417').trim()

export const metadata: Metadata = {
  title: {
    default: 'SportStreamHD - 专业体育视频直播流媒体服务商',
    template: '%s - SportStreamHD',
  },
  description:
    '为体育网站、App、海外 OTT 平台与体育主播团队提供稳定的全球赛事直播流服务：支持播放链接、RTMP 推流、100+ 全球体育电视频道与 OBS 群组机器人，覆盖 12+ 种热门体育项目。',
  keywords: '体育直播流, 体育视频源, RTMP赛事推流, 赛事直播链接, 全球体育电视频道, OBS体育直播源',
  authors: [{ name: 'SportStreamHD' }],
  creator: 'SportStreamHD',
  publisher: 'SportStreamHD',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.sportstreamhd.com'),
  openGraph: {
    title: 'SportStreamHD - 专业体育视频直播流媒体服务商',
    description:
      '自 2014 年以来专注体育赛事直播流技术交付，提供单场播放链接、RTMP 推流、100+ 全球体育电视频道与 OBS 主播机器人。',
    url: 'https://www.sportstreamhd.com',
    siteName: 'SportStreamHD',
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SportStreamHD - 专业体育视频直播流媒体服务商',
    description: '为体育网站、App、IPTV 平台与解说团队提供稳定高清的全球体育赛事直播流服务',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={cn(inter.variable)}>
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.className)}>
        {GA_ID ? (
          <>
            <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_title: document.title,
                    page_location: window.location.href
                  });
                `,
              }}
            />
          </>
        ) : null}

        {BING_UET_ID ? (
          <Script
            id="bing-uet"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w, d, t, u, o) {
                  w[u] = w[u] || [];
                  o.ts = (new Date).getTime();
                  var n = d.createElement(t);
                  n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : "");
                  n.async = 1;
                  n.onload = n.onreadystatechange = function() {
                    var s = this.readyState;
                    s && "loaded" !== s && "complete" !== s || (o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"), n.onload = n.onreadystatechange = null)
                  };
                  var i = d.getElementsByTagName(t)[0];
                  i.parentNode.insertBefore(n, i);
                })(window, document, "script", "uetq", {ti: "${BING_UET_ID}", enableAutoSpaTracking: true});
              `,
            }}
          />
        ) : null}

        {children}
        <Analytics />
      </body>
    </html>
  )
}
