import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/main-layout'
import ApiPlayground from '@/components/preview/api-playground'

export const metadata: Metadata = {
  title: '在线 API 接口调试台',
  description:
    '无需注册即可在线调试 SportStreamHD 体育直播接口与全球体育频道接口，内置演示授权 Key，实时查看 JSON 返回结构、字段说明与 cURL 请求示例。',
  alternates: {
    canonical: '/api-console',
  },
}

export default function ApiConsolePage() {
  return (
    <MainLayout>
      {/* Top Banner */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              给研发同学直接试调 · 内置演示 Key
            </span>
            <h1 className="text-responsive-h2 font-bold mb-4">
              在线 API 接口调试台
            </h1>
            <p className="text-body-lg text-white/90 leading-relaxed">
              不用等销售发 PDF 文档，也不用先注册账号。左侧选好接口（单场直播链接、RTMP 推流参数，或全球体育频道与节目单接口），右侧点一下「Send 发送请求」就能直接看到真实返回的 JSON 数据结构和字段说明。
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-small">
              <Link
                href="/preview"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white font-medium transition-colors"
              >
                想先看视频画面？去直播预览页 →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/90 text-white font-semibold transition-colors"
              >
                申请你的专属正式 Key
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-gray-50">
        <div className="container-custom">
          <ApiPlayground locale="zh" />
        </div>
      </section>
    </MainLayout>
  )
}
