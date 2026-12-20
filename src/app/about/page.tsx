import type { Metadata } from 'next'
import React from 'react'
import MainLayout from '@/components/layout/main-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '关于我们',
  description: '了解 SportStreamHD 团队，自 2014 年以来深耕专业体育视频直播流技术服务超过 10 年',
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="space-section bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom text-center">
          <h1 className="text-responsive-h2 font-bold mb-6">
            专业团队更懂你
          </h1>
          <p className="text-body-lg max-w-3xl mx-auto leading-relaxed text-white/90">
            怀揣着对于体育赛事的热爱，我们团队自 2014 年以来，已经持续深耕亚洲与海外体育流媒体技术服务超过 10 年。
            我们的团队凝聚了数十位资深的体育赛事从业者，核心成员拥有直播吧、Onefootball、SportRadar 等体育科技平台的工作背景。
          </p>
        </div>
      </section>

      {/* Team Experience */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-6">
                深耕体育科技 10 余年
              </h2>
              <div className="space-y-4 text-body text-brand-gray-400">
                <p>
                  自 2014 年成立以来，SportStreamHD 始终专注于体育直播流技术服务领域。
                  我们见证了体育网站、手机 App 到海外大屏 OTT 的每一轮演进，也踩过并解决过无数大型焦点战并发下的真实难题。
                </p>
                <p>
                  我们的团队覆盖流媒体传输工程、全球网络调度、API 产品设计与 7×24 小时赛事巡检，
                  懂技术也懂球迷最在意什么——开球不黑屏、进球不卡顿、延迟尽量低。
                </p>
                <p>
                  多年来，我们为亚洲、欧美、拉美众多体育平台与解说工作室提供稳定可靠的技术支持，
                  用稳定的线路与实在的响应速度赢得了长期复购与口碑。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-brand-primary mb-2">2014</div>
                  <div className="text-body text-brand-gray-400">团队成立年份</div>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-brand-primary mb-2">10+</div>
                    <div className="text-small text-brand-gray-400">行业服务年限</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-brand-primary mb-2">50+</div>
                    <div className="text-small text-brand-gray-400">专业团队成员</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Background */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              核心成员来自知名体育科技企业
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              来自全球主流体育数字平台的一线经验，让我们更明白体育产品上线后真正会遇到什么问题
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center group hover:shadow-card-hover transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-200">
                  OF
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">Onefootball</h3>
                <p className="text-body text-brand-gray-400 mb-4">
                  全球领先的足球数字平台，为球迷提供实时比分、新闻和深度数据分析
                </p>
                <div className="text-small text-brand-primary">数据技术 • 产品设计</div>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-card-hover transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-200">
                  直
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">直播吧</h3>
                <p className="text-body text-brand-gray-400 mb-4">
                  中文区知名的综合体育社区平台，拥有千万级球迷，深耕体育内容和社区运营
                </p>
                <div className="text-small text-brand-primary">社区运营 • 内容策略</div>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-card-hover transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6 text-white text-xl font-bold group-hover:scale-110 transition-transform duration-200">
                  SR
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">SportRadar</h3>
                <p className="text-body text-brand-gray-400 mb-4">
                  全球领先的体育数据技术公司，为全球体育组织与媒体提供专业技术解决方案
                </p>
                <div className="text-small text-brand-primary">技术架构 • 系统开发</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Promise */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              我们的服务承诺
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              专业、稳定、可信赖的体育直播流技术服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">专注 B 端技术服务</h3>
              <p className="text-body text-brand-gray-400">
                深度理解体育平台与工作室需求，提供可落地的技术方案
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">快速响应客户需求</h3>
              <p className="text-body text-brand-gray-400">
                专属客户经理与技术群直接对接，沟通不绕弯
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">全程技术护航</h3>
              <p className="text-body text-brand-gray-400">
                从接口联调、防盗链配置到周末热门赛事值守全程陪伴
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">覆盖全球体育赛事</h3>
              <p className="text-body text-brand-gray-400">
                12+ 球类单场赛事流 + 100+ 全球体育电视频道双线覆盖
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-6">
                技术实力与保障
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-small">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-2">流媒体传输专长</h4>
                    <p className="text-body text-brand-gray-400">
                      深度打磨 RTMP、HTTP-FLV 与 HLS (m3u8) 协议传输，平衡低延迟与全终端兼容性
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-small">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-2">全球多区节点调度</h4>
                    <p className="text-body text-brand-gray-400">
                      按观众主要分布地区灵活匹配 CDN 加速节点，减少跨洲卡顿与首屏等待
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-small">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-2">清晰友好的接口与调试台</h4>
                    <p className="text-body text-brand-gray-400">
                      提供在线 API 调试台和清晰的返回结构，帮你的研发团队省掉大量试错时间
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-small">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-2">7×24 巡检与主备切换</h4>
                    <p className="text-body text-brand-gray-400">
                      重点赛事配置主备线路并实时监测推流健康状态，出现异常迅速切换恢复
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Card className="bg-gradient-to-br from-brand-primary to-brand-light text-white">
                <CardContent className="p-8">
                  <h3 className="text-h3 font-bold mb-6">核心指标</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">89.5%</div>
                      <div className="text-white/80">全球联赛覆盖度</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">2–4s</div>
                      <div className="text-white/80">FLV/RTMP 低延迟</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">100+</div>
                      <div className="text-white/80">全球体育电视频道</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">1080P</div>
                      <div className="text-white/80">主流赛事高清源</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="space-section bg-white">
        <div className="container-custom text-center">
          <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
            准备开始合作？
          </h2>
          <p className="text-body-lg text-brand-gray-400 max-w-2xl mx-auto mb-8">
            无论是新项目调研还是老平台换更稳的直播源，都欢迎随时联系我们聊聊
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" asChild>
              <Link href="/contact">获取试用和报价</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/preview">先看在线直播预览</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
