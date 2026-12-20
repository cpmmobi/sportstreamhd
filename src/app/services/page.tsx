import type { Metadata } from 'next'
import React from 'react'
import MainLayout from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  Globe,
  Zap,
  Shield,
  Clock,
  Monitor,
  Smartphone,
  Tv,
  Mic,
  ArrowRight,
  Link as LinkIcon,
  Database,
  CheckCircle,
  Play,
} from 'lucide-react'

export const metadata: Metadata = {
  title: '服务介绍',
  description:
    '一文看懂 SportStreamHD 四种体育直播流服务：单场直播链接、RTMP 推流、100+ 全球体育电视频道与 OBS 群组机器人，帮你按产品形态快速选对方案。',
  alternates: {
    canonical: '/services',
  },
}

const serviceFeatures = [
  {
    icon: Globe,
    title: '全球多节点可播',
    description: '按你的观众所在地调度线路',
    details: ['亚洲、欧洲、北美、拉美多区覆盖', '避免跨洲绕路卡顿', '支持指定区域防盗链白名单'],
  },
  {
    icon: Zap,
    title: '清晰度与低延迟兼顾',
    description: '主流场次最高 1080P 高清',
    details: ['FLV / RTMP 约 2–4 秒低延迟', 'HLS (m3u8) 约 5–8 秒高兼容', '支持多语种原声与高清画面'],
  },
  {
    icon: Shield,
    title: '焦点大战双路护航',
    description: '扛住周末高峰观赛流量',
    details: ['英超 / 欧冠 / NBA 主备源自动切', '7×24 小时自动化巡检 + 人工值守', '签名防盗链守住你的带宽费用'],
  },
  {
    icon: Clock,
    title: '89.5% 全球联赛覆盖',
    description: '按需挑球类，不用整包买单',
    details: ['12+ 球类按需组合开通', '先挑最核心的 1–3 个球类起步', '随业务增长随时扩容加球类'],
  },
]

const selectionGuide = [
  {
    scenario: '我是体育网站 / 比分 App，不想自建流媒体服务器，想最快上线',
    pick: '单场直播链接服务（FLV / HLS）',
    reason: '开箱即用，你的后端只需调接口换播放链接交给播放器，防盗链和加速都由我们搞定，通常 1–2 天就能上线。',
  },
  {
    scenario: '我已经有自己的流媒体服务器 / 大流量 CDN，想自己加水印、自己控分发',
    pick: 'RTMP 推流服务',
    reason: '我们赛前自动把高清源推到你的推流地址，切片、水印、播放域名和流量账单全部掌握在你自己手里。',
  },
  {
    scenario: '我的观众在欧美 / 拉美，习惯像看有线电视一样 24 小时看 Sky Sports / ESPN',
    pick: '全球体育电视频道（100+ 台）',
    reason: '24 小时全天不间断播出，配套 30 天节目单和台标。采用 CDN 拉流而不是长连接推流，长时间挂播不掉线。',
  },
  {
    scenario: '我是体育解说主播或主播工会，不懂开发，只想在 OBS 里拿纯净画面开播',
    pick: 'OBS 直播源群组机器人',
    reason: '不用写代码，拉进 Telegram / Lark 群发数字指令秒查足篮高清源，贴进 OBS 媒体源就能开播，最快当天用上。',
  },
]

const integrationSteps = [
  { step: 1, title: '沟通平台与球类', description: '告诉我们你的网站/App 形态、目标观众地区和想上的球类', duration: '当天响应' },
  { step: 2, title: '看画质与跑测试', description: '先在「直播预览」看实时画质，确认方案后开通测试 Key', duration: '当天开通' },
  { step: 3, title: '快速联调对接', description: '只需对接 2–3 个标准接口，技术群一对一协助调试', duration: '1–2 天' },
  { step: 4, title: '正式上线护航', description: '配置好域名白名单与加速节点，周末焦点战全程护航', duration: '即时生效' },
]

const useCases = [
  {
    title: '体育 App 与比分应用',
    description: '在赛程详情页直接内嵌高清直播窗口，把纯看比分的流量留下来变成高频活跃用户。',
    features: ['支持 iOS / Android 原生播放器', 'FLV 低延迟与 HLS 高兼容可选', '支持按比赛 ID 自动绑定', '域名/签名防盗链保护'],
    icon: Smartphone,
  },
  {
    title: '体育直播网站与观赛社区',
    description: '一站补齐足球、篮球、网球、板球、电竞等主流场次，彻底告别到处爬野源半场断流的尴尬。',
    features: ['Web 端 H5 / PC 通用播放', '英超/NBA 焦点战主备切换', '按观众区域优化访问速度', '支持多语种解说源'],
    icon: Monitor,
  },
  {
    title: '海外 OTT / IPTV 机顶盒平台',
    description: '把 100+ 欧美主流体育电视台和未来 30 天节目单快速整合进大屏 EPG，满足海外客厅观赛习惯。',
    features: ['Sky Sports / ESPN / DAZN 等大台', '7×24 小时全天不间断播出', '通过 Bunny / Gcore / CF CDN 分发', '含标准台标与每日节目预告'],
    icon: Tv,
  },
  {
    title: '体育解说主播与 MCN 工会',
    description: '专为多主播工作室设计，免去技术开发，群里发指令秒拿无广告纯净 1080P 画面直接进 OBS。',
    features: ['Telegram / Lark 群机器人自助查流', '支持多路备用源随时切换', '按同时播流主播人数灵活计费', '拉群授权最快当天开播'],
    icon: Mic,
  },
]

export default function ServicesPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="space-section bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-responsive-h2 font-bold mb-6">
              四种体育直播流服务，怎么选最省心？
            </h1>
            <p className="text-body-lg leading-relaxed mb-8 text-white/90">
              很多客户第一次来咨询时，会分不清「单场播放链接」「RTMP 推流」「全球体育电视频道」和「OBS 机器人」到底有什么区别。
              下面我们用大白话把每种服务适合谁、怎么接、要注意什么一次讲清楚。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" asChild>
                <Link href="/contact">
                  让客户经理帮你推荐方案
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
                <Link href="/preview">
                  <Play className="mr-2 h-4 w-4" />
                  先看实时直播画质
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Plain-Language Selection Guide */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-3">
              30 秒对号入座：你应该选哪一种？
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              不用研究复杂术语，直接看下面哪句话最像你现在的情况
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-4">
            {selectionGuide.map((row, idx) => (
              <Card key={idx} className="border-l-4 border-l-brand-primary">
                <CardContent className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-semibold text-brand-gray-400 block mb-1">如果你的情况是：</span>
                    <p className="font-semibold text-brand-gray-800">{row.scenario}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <span className="inline-block bg-brand-primary/10 text-brand-primary font-bold text-small px-3 py-1.5 rounded-lg">
                      推荐：{row.pick}
                    </span>
                  </div>
                  <div className="lg:col-span-4 text-small text-brand-gray-400 leading-relaxed">
                    {row.reason}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Four Detailed Service Cards */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              四种技术服务详细介绍
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              每项服务都可以单独开通，也可以组合搭配（例如「单场赛事链接 + 全球体育频道」同时给观众切换）
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 1. 直播链接服务 */}
            <Card className="hover:shadow-card-hover transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-accent to-yellow-500 rounded-xl flex items-center justify-center shrink-0">
                    <LinkIcon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-h3">1. 单场直播链接服务（FLV / HLS）</CardTitle>
                    <p className="text-small text-brand-gray-400 mt-1">开箱即播 · 最受网站与 App 欢迎</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  你不需要自建流媒体服务器，也不需要自己去买 CDN 带宽。开赛前 10–15 分钟，信号自动上线；观众点进直播间时，你的后端调用接口拿一条加密的 HTTPS FLV 或 M3U8 播放链接直接喂给播放器即可。
                </p>
                <div className="bg-brand-gray-800 rounded-lg p-4 font-mono text-small">
                  <div className="text-green-400">GET /api/matches</div>
                  <div className="text-white/70 mt-1">→ 拿到当前可播比赛列表与赛事 ID</div>
                  <div className="text-brand-light mt-2">https://your-edge-domain/live/match_id.flv / .m3u8</div>
                  <div className="text-white/70 mt-1">→ 带时效签名与 Referer 白名单，防止他人盗链</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-small text-brand-gray-400">
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>FLV 延迟约 2–4 秒，HLS 兼顾 iOS 与全终端</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>支持按 1–3 个核心球类先起步，不强捆绑</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>热门场次提供中/英/西/阿多语种及原声</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>通常半天到 2 天即可跑通上线</span></div>
                </div>
              </CardContent>
            </Card>

            {/* 2. RTMP推流服务 */}
            <Card className="hover:shadow-card-hover transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-primary to-brand-light rounded-xl flex items-center justify-center shrink-0">
                    <ArrowRight className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-h3">2. RTMP 推流服务</CardTitle>
                    <p className="text-small text-brand-gray-400 mt-1">直推你的源站 · 适合自有 CDN 大并发平台</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  如果你自己已经有流媒体集群（如阿里云直播、腾讯云、AWS MediaLive、SRS、Nginx-RTMP）和大流量 CDN 合约，只需把推流地址交给我们，赛前我们把 1080P 高清裸流直接推入你的入口，后续水印、多码率切片与播放域名全部由你掌控。
                </p>
                <div className="bg-brand-gray-800 rounded-lg p-4 font-mono text-small">
                  <div className="text-brand-light">rtmp://your-domain.com/live/stream_key</div>
                  <div className="text-white/70 mt-1">← 赛前自动推高清流，赛后自动停止释放通道</div>
                  <div className="text-green-400 mt-2">断线毫秒级检测自动重连</div>
                  <div className="text-white/70 mt-1">→ 兼容主流云媒体服务与自建流媒体网关</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-small text-brand-gray-400">
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>播放域名 100% 归属你自己，无第三方痕迹</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>可自由叠加自家 Logo、防录屏动态水印</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>高并发下结合自有 CDN，带宽综合成本更低</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>提供 API 同步比赛信息与推流状态</span></div>
                </div>
              </CardContent>
            </Card>

            {/* 3. 全球体育电视频道 */}
            <Card className="hover:shadow-card-hover transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shrink-0">
                    <Tv className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-h3">3. 全球体育电视频道（100+ 线性台）</CardTitle>
                    <p className="text-small text-brand-gray-400 mt-1">24 小时全天播出 · 覆盖欧美与国际主流体育网</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  和“开赛前才推流”的单场赛事源不同，全球体育电视频道是 <strong>7×24 小时全天播出的线性电视台</strong>（如 Sky Sports、TNT Sports、ESPN、FOX、DAZN、beIN 等），非常适合习惯看整台节目的欧美、拉美与海外大屏 OTT 用户。
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-small text-brand-gray-800 leading-relaxed">
                  <strong>为什么频道只建议走 CDN 而不是 RTMP 推流？</strong><br />
                  因为 24 小时不断流的频道一旦用单一 RTMP 长连接，跨国网络抖动就会整台掉线；改用 HLS 分片 + 欧美 CDN（如 Bunny、Gcore、Cloudflare）拉流缓冲，短暂抖动会自动重试，观众几乎无感。
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-small text-brand-gray-400">
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>默认开通完整 100+ 体育台列表，含台标路径</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>附带未来约 30 天节目预告表，点赛程直接换台</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>服务端现签时效 HLS 链接，商户密钥不进前端</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>可与单场赛事源同时开通，热门赛一键切原台</span></div>
                </div>
              </CardContent>
            </Card>

            {/* 4. OBS 直播源群组机器人 */}
            <Card className="hover:shadow-card-hover transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <Database className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-h3">4. OBS 直播源群组机器人</CardTitle>
                    <p className="text-small text-brand-gray-400 mt-1">零开发 · 主播团队在群里发消息就能开播</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-body text-brand-gray-400 leading-relaxed">
                  如果你是足球、篮球解说主播或 MCN 工作室，不需要雇程序员对接 API。我们把机器人拉进你的 Telegram 或 Lark 工作群，主播每天开播前发条指令查比赛，拿到纯净无广告的 1080P 链接直接粘进 OBS「媒体源」即可开播。
                </p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-small text-brand-gray-800 leading-relaxed">
                  <strong>使用范围提醒（避免选错）：</strong><br />
                  OBS 机器人专为<strong>主播自己解说再推流到直播间</strong>设计，按同时播流的主播人数计费，<strong>不适合直接嵌入网站或 App 给大批普通观众并发播放</strong>。如果是做网站/App，请选第 1–3 项。
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-small text-brand-gray-400">
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>覆盖全球主流足球、篮球赛事，高清无广告</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>热门场次提供多路备用源，波动随时秒切</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>兼容 OBS Studio、vMix、Streamlabs</span></div>
                  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-brand-success mt-0.5 shrink-0" /><span>确认人数后拉群授权，最快当天即可开播</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Service Features */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              核心服务优势
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              自 2014 年以来持续深耕体育视频信号传输，稳稳接住每一场周末焦点大战
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceFeatures.map((feature, index) => (
              <Card key={index} className="text-center group hover:shadow-card-hover transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-light rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-body text-brand-gray-400 mb-4">{feature.description}</p>
                  <ul className="text-small text-brand-gray-400 space-y-1.5 text-left">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-success mt-1 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              典型应用场景
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              面向不同阶段的 B2B 体育业务，我们都有成熟可复用的接入经验
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="group hover:shadow-card-hover transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-light rounded-lg flex items-center justify-center flex-shrink-0">
                      <useCase.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-h4 font-semibold text-brand-gray-800 mb-3">{useCase.title}</h3>
                      <p className="text-body text-brand-gray-400 mb-4">{useCase.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {useCase.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-3.5 w-3.5 text-brand-success shrink-0" />
                            <span className="text-small text-brand-gray-400">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Process */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              接入流程（最快当天验证上线）
            </h2>
            <p className="text-body text-brand-gray-400 max-w-2xl mx-auto">
              全程 1 对 1 技术群配合，不让对接卡在文档和沟通上
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrationSteps.map((step) => (
              <div key={step.step} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-light rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {step.step}
                </div>
                <h3 className="text-h4 font-semibold text-brand-gray-800 mb-2">{step.title}</h3>
                <p className="text-body text-brand-gray-400 mb-2">{step.description}</p>
                <div className="text-small text-brand-primary font-medium">{step.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="space-section bg-gradient-to-r from-brand-secondary to-brand-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-responsive-h3 font-bold mb-4">想先看画质，还是直接看接口格式？</h2>
          <p className="text-body-lg max-w-2xl mx-auto mb-8 text-white/90">
            你可以直接在线试看当前正在进行的比赛画面，或者打开 API 调试台查看返回数据结构；确定好方向后提交表单，客户经理 Bibby 会第一时间联系你。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link href="/contact">
                获取试用和报价
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
              <Link href="/preview">在线直播预览</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
              <Link href="/api-console">在线 API 调试</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
