'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { addUTMToLink } from '@/lib/utm-persistence'

const navigation = {
  main: [
    { name: '服务介绍', href: '/services' },
    { name: '直播预览', href: '/preview' },
    { name: 'API 调试', href: '/api-console' },
    { name: '关于我们', href: '/about' },
  ],
  resources: [
    { name: '常见问题', href: '/faq' },
    { name: '免责声明', href: '/disclaimer' },
    { name: '隐私政策', href: '/privacy' },
  ],
}

const sports = [
  '⚽ 足球', '🏀 篮球', '⚾ 棒球', '🎾 网球',
  '🎮 电竞', '🏓 乒乓球', '🏸 羽毛球', '🏐 排球',
  '🏏 板球', '🎱 斯诺克', '🏎️ 赛车', '🏒 冰球',
]

export default function Footer() {
  return (
    <footer className="bg-brand-secondary text-white">
      <div className="container-custom">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-light flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold">
                  Sport<span className="text-brand-light">StreamHD</span>
                </span>
              </Link>
              <p className="text-white/80 text-body mb-6">
                专业体育直播流技术服务商，为体育网站、App、海外 OTT 平台与主播团队提供稳定、多元化的全球赛事直播流接入服务。
              </p>
              <Button variant="accent" asChild>
                <Link href={addUTMToLink('/contact')}>获取试用和报价</Link>
              </Button>
            </div>

            {/* Navigation Links */}
            <div>
              <h3 className="text-h4 font-semibold mb-4">核心服务</h3>
              <ul className="space-y-3">
                {navigation.main.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-white/80 hover:text-white transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-h4 font-semibold mb-4">资源与条款</h3>
              <ul className="space-y-3">
                {navigation.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-white/80 hover:text-white transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-h4 font-semibold mb-4">专属商务对接</h3>
              <ul className="space-y-3 text-small text-white/80">
                <li>客户经理：Bibby</li>
                <li>
                  Telegram：
                  <a
                    href="https://t.me/smash_36"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-light hover:underline"
                  >
                    @smash_36
                  </a>
                </li>
                <li>
                  邮箱：
                  <a href="mailto:bibby@sportstreamhd.com" className="text-brand-light hover:underline">
                    bibby@sportstreamhd.com
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="text-white hover:underline">
                    在线提交需求表单 →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Sports Coverage */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <h3 className="text-h4 font-semibold mb-4">支持的体育项目</h3>
            <div className="flex flex-wrap gap-3">
              {sports.map((sport, index) => (
                <span key={index} className="px-3 py-1 bg-white/10 rounded-full text-small text-white/90">
                  {sport}
                </span>
              ))}
            </div>
          </div>

          {/* Four Technical Services */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <h3 className="text-h4 font-semibold mb-4">四种技术服务形式</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">直播链接服务</h4>
                <p className="text-white/80 text-small">提供可直接播放的 FLV / HLS 链接与防盗链保护，开箱即用，最快当天接入</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">RTMP 推流服务</h4>
                <p className="text-white/80 text-small">把高清信号直接推到你自己的流媒体服务器，转码、水印、CDN 成本全可控</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">全球体育电视频道</h4>
                <p className="text-white/80 text-small">100+ 欧美及国际 24 小时线性体育台（Sky Sports、ESPN 等），附带 30 天节目单</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">OBS 直播源机器人</h4>
                <p className="text-white/80 text-small">拉进 Telegram / Lark 群，发指令秒取足篮高清源，贴进 OBS 即可开播</p>
              </div>
            </div>
          </div>

          {/* Professional Team */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="bg-gradient-to-r from-brand-primary/20 to-brand-light/20 rounded-xl p-6">
              <h3 className="text-h3 font-semibold mb-3">专业团队更懂你</h3>
              <p className="text-white/90">
                怀揣着对于体育赛事的热爱，我们团队自 2014 年以来，已经为亚洲区中文地区及海外平台服务超过 10 年。
                我们的团队凝聚了数十位资深的体育赛事从业者，也有不少来自于直播吧、onefootball、SportRadar 等公司的工作经验。
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/80 text-small">
              © {new Date().getFullYear()} SportStreamHD. 保留所有权利。
            </div>
            <div className="flex items-center space-x-6 text-small">
              <span className="text-white/80">支付方式：USDT、USDC、BTC、ETH 等加密货币</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-success rounded-full animate-pulse"></div>
                <span className="text-white/80">服务状态：正常运行</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
