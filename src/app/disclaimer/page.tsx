import type { Metadata } from 'next'
import React from 'react'
import MainLayout from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = {
  title: '免责声明',
  description: 'SportStreamHD 服务性质说明、版权责任边界与免责声明',
  alternates: {
    canonical: '/disclaimer',
  },
}

export default function DisclaimerPage() {
  return (
    <MainLayout>
      <section className="space-section bg-brand-gray-50 min-h-screen">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-responsive-h2 font-bold text-brand-gray-800 mb-4">
              免责声明
            </h1>
            <p className="text-body text-brand-gray-400">
              最后更新时间：2026年12月
            </p>
          </div>

          <div className="space-y-8">
            {/* 服务性质 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-h3 text-brand-primary">服务性质说明</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  SportStreamHD（以下简称&ldquo;我们&rdquo;或&ldquo;本平台&rdquo;）是一家专业的技术服务提供商，
                  <strong className="text-brand-gray-800">仅提供体育赛事直播流的技术传输与接口分发服务</strong>，
                  包括单场直播链接、RTMP 推流、全球体育电视频道技术传输及 OBS 直播源群组机器人等技术方案。
                </p>
                <p className="text-body text-brand-gray-400 leading-relaxed mt-4">
                  <strong className="text-brand-error">重要声明：我们不拥有、不控制、不提供任何体育赛事内容的版权或播映授权。</strong>
                  我们的服务范围严格限定在技术层面的流媒体传输服务。
                </p>
              </CardContent>
            </Card>

            {/* 版权责任 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-h3 text-brand-primary">版权责任说明</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-body text-brand-gray-400">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-brand-gray-800 mb-2">客户责任</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>客户必须自行确保在其目标运营区域内对所播内容具备合法合规的权利或授权</li>
                      <li>客户需自行承担其产品和内容使用所产生的一切法律与版权责任</li>
                      <li>客户应遵守其运营及目标观众所在地区的相关法律法规</li>
                      <li>客户不得将技术服务用于任何违法或恶意滥用场景</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-brand-gray-800 mb-2">我们的立场</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>我们不对客户终端产品的内容运营承担版权审查义务</li>
                      <li>我们不承担因客户内容使用而产生的任何法律或商业责任</li>
                      <li>我们不参与任何第三方版权纠纷或法律争议</li>
                      <li>我们保留在收到合法合规通知后暂停或终止相关技术服务的权利</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 服务限制 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-h3 text-brand-primary">服务限制与免责</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-3">技术服务限制</h4>
                    <ul className="list-disc list-inside space-y-2 text-body text-brand-gray-400">
                      <li>上游信号源变更、网络中断或技术故障可能影响传输质量</li>
                      <li>第三方 CDN 或运营商波动可能导致短暂卡顿</li>
                      <li>不可抗力因素可能影响服务的正常运行</li>
                      <li>系统维护升级前会尽量提前通知并错开重点赛事时段</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-brand-gray-800 mb-3">免责条款</h4>
                    <ul className="list-disc list-inside space-y-2 text-body text-brand-gray-400">
                      <li>不保证技术传输在极端网络环境下 100% 零波动</li>
                      <li>不承担因不可抗力或第三方故障造成的间接损失</li>
                      <li>不对客户自身业务的商业盈亏承担连带责任</li>
                      <li>不承担第三方播放器或客户自建基础设施的故障责任</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 联系方式 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-h3 text-brand-primary">联系我们</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-brand-gray-50 rounded-lg p-5 space-y-2 text-body text-brand-gray-400">
                  <p>如果您对本免责声明有任何疑问，请联系：</p>
                  <p><strong>邮箱：</strong> <a href="mailto:bibby@sportstreamhd.com" className="text-brand-primary hover:underline">bibby@sportstreamhd.com</a></p>
                  <p><strong>Telegram：</strong> <a href="https://t.me/smash_36" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">@smash_36</a></p>
                  <p><strong>在线时段：</strong> 每天 10:30 – 20:30（新加坡时间 UTC+8）</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
