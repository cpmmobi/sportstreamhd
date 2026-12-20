import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/main-layout'
import SimpleContactForm from '@/components/contact/simple-contact-form'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, MessageCircle, Clock, Shield, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: '联系我们 - 获取试用与报价',
  description:
    '提交你的体育直播流对接需求（单场直播链接、RTMP 推流、100+ 全球体育电视频道或 OBS 主播机器人），专属客户经理 Bibby 在工作时段第一时间一对一响应。',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="space-section bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom text-center">
          <h1 className="text-responsive-h2 font-bold mb-6">
            获取试用与报价方案
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto leading-relaxed text-white/90">
            花 1 分钟勾选你需要的服务、观众地区和球类，专属客户经理 Bibby 会根据你的实际业务直接给出推荐方案、清晰报价与测试安排
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom">
          {/* 3 Service Promise Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-brand-primary" />
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-1.5">快速建联响应</h3>
                <p className="text-small text-brand-gray-400">
                  新加坡时间（UTC+8）10:30–20:30 内第一时间通过 Telegram / WhatsApp / 邮件联系你
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-brand-primary" />
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-1.5">先看画质再合作</h3>
                <p className="text-small text-brand-gray-400">
                  支持提前体验
                  <Link href="/preview" className="text-brand-primary underline mx-1">
                    在线实时画面
                  </Link>
                  与
                  <Link href="/api-console" className="text-brand-primary underline mx-1">
                    API 调试台
                  </Link>
                  ，确认满意再对接
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-brand-primary" />
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-1.5">技术群 1 对 1 协助</h3>
                <p className="text-small text-brand-gray-400">
                  拉专属技术对接群，协助配好防盗链白名单、CDN 线路和联调细节，最快 1–2 天上线
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Form + Direct Contact Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <SimpleContactForm locale="zh" />
            </div>

            <div className="lg:col-span-4 space-y-6">
              {/* Account Manager Card */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <span className="inline-block text-xs font-semibold text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full mb-2">
                      专属客户经理
                    </span>
                    <h3 className="text-h4 font-bold text-brand-gray-800">Bibby · SportStreamHD</h3>
                    <p className="text-small text-brand-gray-400 mt-1">
                      提交左侧表单后我会自动收到完整需求，避免反复问答；也可以直接通过以下方式联系我：
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-brand-gray-200 text-small">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-brand-gray-800">Telegram</div>
                        <a
                          href="https://t.me/smash_36"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-primary hover:underline font-medium"
                        >
                          @smash_36
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-brand-gray-800">商务邮箱</div>
                        <a
                          href="mailto:bibby@sportstreamhd.com"
                          className="text-brand-primary hover:underline font-medium"
                        >
                          bibby@sportstreamhd.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-brand-gray-800">在线响应时段</div>
                        <div className="text-brand-gray-400">每天 10:30 – 20:30（新加坡时间 UTC+8）</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Tips Card */}
              <Card>
                <CardContent className="p-6 space-y-3">
                  <h4 className="font-semibold text-brand-gray-800">填写前小贴士</h4>
                  <ul className="space-y-2 text-small text-brand-gray-400 leading-relaxed">
                    <li>• <strong>还没想好选链接还是推流？</strong>先选「赛事直播线路接口服务」，建联后按你的服务器情况再定就行。</li>
                    <li>• <strong>观众主要在欧美或拉美？</strong>建议一并勾上「全球体育频道（100+ 体育台）」，很多客户会组合开通。</li>
                    <li>• <strong>支持加密货币结算：</strong>USDT / USDC / BTC 均支持按月或按季灵活续费。</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
