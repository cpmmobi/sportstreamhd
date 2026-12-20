import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/main-layout'

export const metadata: Metadata = {
  title: '隐私政策',
  description: 'SportStreamHD 隐私政策，了解我们如何保护您的个人信息和数据安全',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="space-section bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom text-center">
          <h1 className="text-responsive-h2 font-bold mb-6">隐私政策</h1>
          <p className="text-body-lg max-w-2xl mx-auto leading-relaxed text-white/90">
            SportStreamHD 团队致力于保护您的隐私，本政策详细说明我们的数据处理方式
          </p>
          <p className="text-body text-white/80 mt-4">最后更新：2026年12月</p>
        </div>
      </section>

      {/* 隐私政策内容 */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-12">
            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">1. 简介</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed">
                SportStreamHD 团队（以下简称&ldquo;我们&rdquo;）致力于保护您的隐私。本隐私政策说明了我们如何收集、使用、存储和保护您在使用我们的体育流媒体技术服务或提交商务咨询时提供的信息。
              </p>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">2. 我们收集的信息</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">2.1 您主动提供的信息</h3>
                  <ul className="list-disc list-inside text-body text-brand-gray-400 space-y-2 ml-4">
                    <li>联系表单提交的联系方式（如工作邮箱、Telegram、WhatsApp）</li>
                    <li>项目信息（目标地区、产品网址、感兴趣的体育项目与服务类型）</li>
                    <li>客户支持沟通过程中主动提供的对接资料</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">2.2 自动收集的信息</h3>
                  <ul className="list-disc list-inside text-body text-brand-gray-400 space-y-2 ml-4">
                    <li>基础访问信息（IP 地址、浏览器类型、操作系统）</li>
                    <li>页面访问与来源渠道统计，用于优化网站易用性</li>
                    <li>Cookies 和类似统计技术收集的匿名数据</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">3. 我们如何使用您的信息</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed mb-4">
                我们使用收集的信息仅用于以下目的：
              </p>
              <ul className="list-disc list-inside text-body text-brand-gray-400 space-y-2 ml-4">
                <li>为您安排专属客户经理沟通报价与测试方案</li>
                <li>配置您的域名白名单、防盗链规则与 CDN 加速节点</li>
                <li>提供持续的技术支持与服务通知</li>
                <li>防止垃圾表单提交、接口滥用和非法盗链</li>
              </ul>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">4. 信息共享与保密</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed mb-4">
                我们绝不会出售、出租或向无关第三方透露您的业务和联系方式。仅在获得您的明确同意、必要的基础设施服务协作或适用法律法规要求的情况下，才会按最小必要原则处理相关信息。
              </p>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">5. 数据安全</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed">
                我们采用 HTTPS 加密传输、最小权限访问控制和安全存储措施来保护您的信息，防止未经授权的访问、披露或篡改。
              </p>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">6. 您的权利</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed">
                您可以随时联系我们查询、更正或要求删除您之前提交的商务联系信息。
              </p>
            </section>

            <section>
              <h2 className="text-h3 font-bold text-brand-gray-800 mb-6">7. 联系我们</h2>
              <p className="text-body text-brand-gray-400 leading-relaxed mb-4">
                如果您对本隐私政策有任何疑问或删除信息请求，请通过以下方式联系我们：
              </p>
              <div className="bg-brand-gray-50 rounded-lg p-6">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  <strong className="text-brand-gray-800">SportStreamHD 团队</strong><br />
                  邮箱：<a href="mailto:bibby@sportstreamhd.com" className="text-brand-primary hover:underline">bibby@sportstreamhd.com</a><br />
                  Telegram：<a href="https://t.me/smash_36" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">@smash_36</a><br />
                  网站：<Link href="/contact" className="text-brand-primary hover:text-brand-secondary underline">联系我们页面</Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
