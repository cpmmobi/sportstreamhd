// SportStreamHD 独立统计工具（仅使用 SportStreamHD 自己的 NEXT_PUBLIC_GA_ID，不共用主站任何追踪 ID）

const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || '').trim()

export const trackPageView = (url: string, title?: string) => {
  if (GA_ID && typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_ID, {
      page_title: title || document.title,
      page_location: url,
    })
  }
}

export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (GA_ID && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value,
    })
  }
}

export const trackFormSubmit = (formName: string, success = true) => {
  trackEvent('form_submit', 'engagement', formName, success ? 1 : 0)
}

export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent('click', 'engagement', `${buttonName}${location ? `_${location}` : ''}`)
}

export const trackServiceInterest = (serviceType: string, sportsCount: number) => {
  trackEvent('service_interest', 'business', serviceType, sportsCount)
}

export const trackContactPreference = (contactMethod: string) => {
  const method = contactMethod.startsWith('@') ? 'telegram' : 'other'
  trackEvent('contact_preference', 'business', method)
}

export const trackPageDwellTime = (pageName: string, duration: number) => {
  trackEvent('page_dwell_time', 'engagement', pageName, Math.round(duration / 1000))
}
