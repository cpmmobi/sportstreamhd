import type { Metadata } from 'next'
import React from 'react'
import MainLayout from '@/components/layout/main-layout'
import FaqClient from './faq-client'
import { FAQ_ITEMS } from './faq-data'

export const metadata: Metadata = {
  title: '常见问题',
  description:
    'SportStreamHD 常见问题大白话解答：直播链接和 RTMP 推流怎么选、全球体育电视频道为什么走 CDN、OBS 机器人适用范围、防盗链设置、免费测试与 USDT/USDC 结算方式。',
  alternates: {
    canonical: '/faq',
  },
}

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <MainLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqClient />
    </MainLayout>
  )
}
