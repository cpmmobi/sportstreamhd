import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/main-layout'
import { CoverageTabs } from '@/components/preview/coverage-tabs'
import { getStreamsPreview } from '@/lib/streams-preview'
import { fetchIptvSchedule } from '@/lib/iptv-schedule'
import iptvChannels from '@/content/iptv-channels.json'
import type { ChannelGroup } from '@/components/preview/channels-preview'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '直播预览与全球体育频道表',
  description:
    '在线实时查看当前正在进行的体育比赛直播画面抓拍，以及 100+ 欧美与国际主流体育电视台目录和未来 30 天赛事播出节目表。',
  alternates: {
    canonical: '/preview',
  },
}

export default async function PreviewPage({
  searchParams,
}: {
  searchParams?: { tab?: string }
}) {
  const initialTab: 'streams' | 'channels' =
    searchParams?.tab === 'channels' ? 'channels' : 'streams'

  const [streamsPreview, initialSchedule] = await Promise.all([
    getStreamsPreview(),
    fetchIptvSchedule(),
  ])

  const channelGroups: ChannelGroup[] = (iptvChannels.groups || []).map((g) => ({
    tag: g.code,
    region: g.regionZh,
    channels: g.channels.map((ch) => ({
      id: ch.id,
      name: ch.name,
      logo: ch.logo,
    })),
  }))

  return (
    <MainLayout>
      {/* Top Banner */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              实时画质与频道目录验货
            </span>
            <h1 className="text-responsive-h2 font-bold mb-4">
              在线直播预览 &amp; 100+ 全球体育频道表
            </h1>
            <p className="text-body-lg text-white/90 leading-relaxed">
              先看真实在播画面，再决定要不要对接。下面可以切换查看「当前正在开赛的实时比赛抓拍」和「100+ 欧美主流体育电视台目录与未来 30 天节目单」。
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-small">
              <Link
                href="/services"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white font-medium transition-colors"
              >
                分不清赛事源和电视频道的区别？点这里看说明 →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/90 text-white font-semibold transition-colors"
              >
                申请正式测试 Key 与报价
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CoverageTabs
        locale="zh"
        initialTab={initialTab}
        streamsPreview={streamsPreview}
        channelGroups={channelGroups}
        initialSchedule={initialSchedule}
      />
    </MainLayout>
  )
}
