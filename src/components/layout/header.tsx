'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { trackButtonClick } from '@/lib/analytics'
import { addUTMToLink } from '@/lib/utm-persistence'

const navigation = [
  { name: '首页', href: '/' },
  { name: '服务介绍', href: '/services' },
  { name: '直播预览', href: '/preview' },
  { name: 'API 调试', href: '/api-console' },
  { name: '常见问题', href: '/faq' },
  { name: '关于我们', href: '/about' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b border-brand-gray-100',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-white/95 backdrop-blur-sm'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-light flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-brand-gray-800">
              Sport<span className="text-brand-primary">StreamHD</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navigation.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'text-body font-medium transition-colors duration-200',
                    active
                      ? 'text-brand-primary font-semibold'
                      : 'text-brand-gray-800/80 hover:text-brand-primary'
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4 shrink-0">
            <Button variant="accent" asChild>
              <Link
                href={addUTMToLink('/contact')}
                onClick={() => trackButtonClick('获取试用和报价', 'header')}
              >
                获取试用和报价
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-brand-gray-800 hover:text-brand-primary hover:bg-brand-gray-50 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="切换菜单"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-brand-gray-100 py-4 space-y-2 shadow-lg rounded-b-xl px-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block py-2 px-3 rounded-lg text-body font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-brand-primary/10 text-brand-primary font-semibold'
                    : 'text-brand-gray-800 hover:bg-brand-gray-50'
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2">
              <Button variant="accent" className="w-full" asChild>
                <Link
                  href={addUTMToLink('/contact')}
                  onClick={() => trackButtonClick('获取试用和报价', 'mobile_header')}
                >
                  获取试用和报价
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
