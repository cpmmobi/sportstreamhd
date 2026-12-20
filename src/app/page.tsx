import type { Metadata } from 'next'
import React from 'react'
import MainLayout from '@/components/layout/main-layout'
import HeroSection from '@/components/home/hero-section'
import SportsSection from '@/components/home/sports-section'
import TeamSection from '@/components/home/team-section'

export const metadata: Metadata = {
  title: 'SportStreamHD - 专业体育视频直播流媒体服务商',
  description:
    '为体育网站、App、海外 OTT 平台与体育主播团队提供稳定的全球赛事直播流服务：支持播放链接、RTMP 推流、100+ 全球体育电视频道与 OBS 群组机器人，覆盖 12+ 种热门体育项目。',
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <SportsSection />
      <TeamSection />
    </MainLayout>
  )
}
