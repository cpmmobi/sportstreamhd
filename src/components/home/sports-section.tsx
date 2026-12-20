'use client'

import React from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const sports = [
  { name: '足球', icon: '⚽', description: '全球最受欢迎的体育项目', leagues: ['英超', '西甲', '德甲', '意甲', '欧冠'] },
  { name: '篮球', icon: '🏀', description: '包含 NBA、CBA 等顶级联赛', leagues: ['NBA', 'CBA', '欧洲篮球'] },
  { name: '棒球', icon: '⚾', description: '美国职业大联盟等赛事', leagues: ['MLB', '日职', '韩职'] },
  { name: '网球', icon: '🎾', description: '四大满贯及 ATP/WTA 赛事', leagues: ['温网', '美网', 'ATP'] },
  { name: '电竞', icon: '🎮', description: '热门电竞游戏赛事', leagues: ['LOL', 'DOTA2', 'CS2'] },
  { name: '乒乓球', icon: '🏓', description: '国际乒联系列赛事', leagues: ['世乒赛', 'WTT', '奥运'] },
  { name: '羽毛球', icon: '🏸', description: 'BWF 世界羽联赛事', leagues: ['世锦赛', '全英赛', '奥运'] },
  { name: '排球', icon: '🏐', description: '国际排联系列赛事', leagues: ['世界杯', '世锦赛', '奥运'] },
  { name: '板球', icon: '🏏', description: '英联邦与南亚热门运动', leagues: ['IPL', 'T20', '世界杯'] },
  { name: '斯诺克', icon: '🎱', description: '世界职业斯诺克赛事', leagues: ['世锦赛', '大师赛', '英锦赛'] },
  { name: '赛车', icon: '🏎️', description: '国际顶级赛车运动', leagues: ['F1', 'MotoGP', 'WRC'] },
  { name: '冰球', icon: '🏒', description: '职业冰球联赛', leagues: ['NHL', 'KHL', '奥运'] },
]

export default function SportsSection() {
  return (
    <section className="space-section bg-brand-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-responsive-h2 font-bold text-brand-gray-800 mb-4">
            12+ 种体育项目全覆盖
          </h2>
          <p className="text-body-lg text-brand-gray-400 max-w-3xl mx-auto">
            从主流的足球、篮球、网球、板球，到专业的赛车、冰球和电竞，按你的观众口味自由挑球类开通，不用把用不上的项目打包买单
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sports.map((sport, index) => (
            <Card key={index} className="group hover:shadow-card-hover transition-all duration-300 hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {sport.icon}
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-2">
                  {sport.name}
                </h3>
                <p className="text-body text-brand-gray-400 mb-4">
                  {sport.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {sport.leagues.map((league, leagueIndex) => (
                    <span
                      key={leagueIndex}
                      className="px-2 py-1 bg-brand-primary/10 text-brand-primary text-small rounded-full"
                    >
                      {league}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Four Technical Services */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              四种技术服务形式，一眼看懂该选哪一种
            </h3>
            <p className="text-body text-brand-gray-400 max-w-3xl mx-auto">
              不管是做体育网站、手机 App、海外电视盒子，还是自己做体育解说主播，都能直接对号入座
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 1. 直播链接服务 */}
            <Card className="group hover:shadow-card-hover hover:border-brand-primary/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-accent to-yellow-500 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-brand-accent bg-brand-accent/10 px-2.5 py-0.5 rounded-full mb-1">
                      最省事 · 开箱即播
                    </span>
                    <h4 className="text-h4 font-semibold text-brand-gray-800">单场直播链接服务（FLV / HLS）</h4>
                  </div>
                </div>
                <p className="text-body text-brand-gray-400 mb-4 leading-relaxed">
                  <strong>适合谁：</strong>不想自己搭流媒体服务器、想尽快把比赛画面嵌进网站或 App 的团队。你只需在后端调接口拿一条带防盗链签名的播放地址，丢给前端播放器就能播，开赛前自动上流。
                </p>
                <div className="bg-brand-gray-50 rounded-lg p-4 font-mono text-small text-left">
                  <div className="text-brand-primary">GET /api/matches → 查询今日可播比赛</div>
                  <div className="text-brand-gray-400 mt-1">→ 换取带域名白名单保护的 FLV / M3U8 播放链接</div>
                </div>
              </CardContent>
            </Card>

            {/* 2. RTMP推流服务 */}
            <Card className="group hover:shadow-card-hover hover:border-brand-primary/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-primary to-brand-light rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-brand-primary bg-brand-primary/10 px-2.5 py-0.5 rounded-full mb-1">
                      适合自有 CDN · 完全自主可控
                    </span>
                    <h4 className="text-h4 font-semibold text-brand-gray-800">RTMP 推流服务</h4>
                  </div>
                </div>
                <p className="text-body text-brand-gray-400 mb-4 leading-relaxed">
                  <strong>适合谁：</strong>已经有自己的流媒体服务器或大流量 CDN，想自己加平台水印、自己切清晰度、完全掌控播放域名和带宽成本的成熟平台。你给推流地址，我们赛前自动把高清源推过去。
                </p>
                <div className="bg-brand-gray-50 rounded-lg p-4 font-mono text-small text-left">
                  <div className="text-brand-primary">rtmp://your-domain.com/live/stream</div>
                  <div className="text-brand-gray-400 mt-1">← 我们赛前自动推高清流到你的服务器，赛后自动断流</div>
                </div>
              </CardContent>
            </Card>

            {/* 3. 全球体育电视频道 */}
            <Card className="group hover:shadow-card-hover hover:border-brand-primary/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-1">
                      7×24 全天播 · 欧美热门大台
                    </span>
                    <h4 className="text-h4 font-semibold text-brand-gray-800">全球体育电视频道（100+ 频道）</h4>
                  </div>
                </div>
                <p className="text-body text-brand-gray-400 mb-4 leading-relaxed">
                  <strong>适合谁：</strong>面向欧美、拉美或海外华人的 OTT / IPTV 平台。汇集 Sky Sports、ESPN、TNT Sports、FOX 等 100+ 国际体育台 24 小时不断流，附带台标与未来 30 天节目单，通过 CDN 拉流更稳不掉线。
                </p>
                <div className="bg-brand-gray-50 rounded-lg p-4 font-mono text-small text-left">
                  <div className="text-brand-primary">GET /v1/iptv/channels & /schedule</div>
                  <div className="text-brand-gray-400 mt-1">→ 频道目录 + 30 天节目单 + CDN HLS 播放地址</div>
                </div>
              </CardContent>
            </Card>

            {/* 4. OBS 直播源群组机器人 */}
            <Card className="group hover:shadow-card-hover hover:border-brand-primary/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-1">
                      零代码 · 主播拉群当天开播
                    </span>
                    <h4 className="text-h4 font-semibold text-brand-gray-800">OBS 直播源群组机器人</h4>
                  </div>
                </div>
                <p className="text-body text-brand-gray-400 mb-4 leading-relaxed">
                  <strong>适合谁：</strong>体育解说主播、直播工会。不用写一行代码，把机器人拉进你的 Telegram / Lark 工作群，主播发一条指令就能拿到无广告高清足篮球源，直接粘贴到 OBS 媒体源解说开播。
                </p>
                <div className="bg-brand-gray-50 rounded-lg p-4 font-mono text-small text-left">
                  <div className="text-brand-primary">群内回复：666 → 查询当日足篮赛事</div>
                  <div className="text-brand-gray-400 mt-1">→ 回复赛事序号，秒拿纯净高清 OBS 拉流地址</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 text-center flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/services">
                查看四种服务详细区别与选型指南
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/preview">在线试看实时比赛画面与频道表</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
