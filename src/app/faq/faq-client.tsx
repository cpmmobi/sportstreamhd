'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, Shield, Zap, Users, Tv } from 'lucide-react'
import { FAQ_ITEMS } from './faq-data'

const categoryInfo = {
  choose: {
    title: '方案选型',
    icon: Zap,
    color: 'from-blue-500 to-blue-600',
    description: '搞清楚四种服务怎么选不踩坑',
  },
  technical: {
    title: '画质、延迟与防盗链',
    icon: Shield,
    color: 'from-indigo-500 to-blue-600',
    description: '清晰度、协议延迟与安全防护说明',
  },
  channel_obs: {
    title: '电视频道与 OBS 机器人',
    icon: Tv,
    color: 'from-green-500 to-emerald-600',
    description: '100+ 线性台与主播零代码开播说明',
  },
  business: {
    title: '测试、合作与结算',
    icon: Users,
    color: 'from-amber-500 to-orange-500',
    description: '试用流程、按球类开通与付款方式',
  },
}

export default function FaqClient() {
  const [openItems, setOpenItems] = useState<string[]>(['2', '3'])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredFaqs =
    selectedCategory === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="space-section bg-gradient-to-br from-brand-secondary to-brand-primary text-white">
        <div className="container-custom text-center">
          <h1 className="text-responsive-h2 font-bold mb-6">常见问题解答</h1>
          <p className="text-body-lg max-w-2xl mx-auto leading-relaxed text-white/90">
            把大家对接前最常问的 10 个问题用大白话整理在这里，帮你 3 分钟摸清选型、画质、防盗链和合作流程
          </p>
        </div>
      </section>

      {/* Category Filter Cards */}
      <section className="space-section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {Object.entries(categoryInfo).map(([key, info]) => {
              const Icon = info.icon
              const isSelected = selectedCategory === key
              return (
                <Card
                  key={key}
                  className={`cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'ring-2 ring-brand-primary shadow-card-hover'
                      : 'hover:shadow-card-hover'
                  }`}
                  onClick={() => setSelectedCategory(isSelected ? 'all' : key)}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-lg flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-h4 font-semibold text-brand-gray-800 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-small text-brand-gray-400">{info.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mb-10">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
            >
              查看全部 {FAQ_ITEMS.length} 个问题
            </Button>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFaqs.map((item) => {
              const isOpen = openItems.includes(item.id)
              return (
                <Card key={item.id} className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-brand-gray-50 transition-colors"
                  >
                    <h3 className="text-h4 font-semibold text-brand-gray-800 pr-4">
                      {item.question}
                    </h3>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-brand-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-brand-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <CardContent className="px-6 pb-6 pt-0">
                      <div className="border-t border-brand-gray-200 pt-4">
                        <p className="text-body text-brand-gray-400 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </CardContent>
                  )}
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="space-section bg-brand-gray-50">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-responsive-h3 font-bold text-brand-gray-800 mb-4">
              还有具体业务场景想确认？
            </h2>
            <p className="text-body-lg text-brand-gray-400 mb-8">
              告诉我们你的产品形态和目标观众地区，专属客户经理 Bibby 会直接给你最省事的搭配建议和报价
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">提交需求获取报价</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/preview">先看实时直播画面</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
