import nodemailer from 'nodemailer'

type MailCopy = { subject: string; text: string; html: string }

const BRAND_NAME = 'SportStreamHD'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sportstreamhd.com'
const MANAGER_NAME = process.env.BRAND_MANAGER_NAME || 'Bibby'
const SUPPORT_EMAIL = process.env.BRAND_SUPPORT_EMAIL || process.env.SMTP_REPLY_TO || 'bibby@sportstreamhd.com'
const SUPPORT_TG = (process.env.BRAND_TG_HANDLE || 'smash_36').replace(/^@/, '')
const SUPPORT_TG_URL = SUPPORT_TG ? `https://t.me/${SUPPORT_TG}` : ''

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapHtml(locale: string, body: string) {
  const brand =
    locale === 'en' ? 'SportStreamHD · HD Sports Broadcast Delivery' : 'SportStreamHD · 高清体育赛事直播流服务'
  return `<!DOCTYPE html>
<html lang="${locale === 'en' ? 'en' : locale === 'zh-TW' ? 'zh-Hant' : 'zh-Hans'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${BRAND_NAME}</title>
</head>
<body style="margin:0;padding:0;background:#F1F5FA;color:#0B1726;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F1F5FA;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border:2px solid #0B1726;">
          <tr>
            <td style="height:6px;background:#0066CC;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:28px 28px 8px 28px;">
              <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#0066CC;font-weight:700;">SPORTSTREAMHD</p>
              <p style="margin:8px 0 0 0;font-size:13px;color:#475569;">${escapeHtml(brand)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px 28px;font-size:15px;line-height:1.7;color:#0B1726;">
              ${body}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;border-top:2px solid #0B1726;background:#EFF6FF;font-size:12px;line-height:1.6;color:#475569;">
              <strong style="color:#0B1726;">${BRAND_NAME}</strong><br />
              <a href="${SITE_URL}" style="color:#0066CC;text-decoration:none;">${SITE_URL.replace(/^https?:\/\//, '')}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function contactBlockHtml(locale: string) {
  const tgRow = SUPPORT_TG
    ? `<p style="margin:8px 0 0 0;font-size:14px;color:#0B1726;">Telegram: <a href="${SUPPORT_TG_URL}" style="color:#0066CC;font-weight:700;text-decoration:none;">@${escapeHtml(SUPPORT_TG)}</a></p>`
    : ''
  const title =
    locale === 'en' ? 'Your Account Manager' : locale === 'zh-TW' ? '專屬客戶經理' : '专属客户经理'
  const emailLabel = locale === 'en' ? 'Email: ' : locale === 'zh-TW' ? '郵箱：' : '邮箱：'

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px solid #0B1726;background:#EFF6FF;">
  <tr>
    <td style="width:6px;background:#0066CC;"></td>
    <td style="padding:16px 18px;">
      <p style="margin:0 0 8px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#0066CC;font-weight:700;">${title}</p>
      <p style="margin:0;font-size:15px;font-weight:700;color:#0B1726;">${escapeHtml(MANAGER_NAME)}</p>
      ${tgRow}
      <p style="margin:4px 0 0 0;font-size:14px;color:#0B1726;">${emailLabel}<a href="mailto:${escapeHtml(SUPPORT_EMAIL)}" style="color:#0066CC;font-weight:700;text-decoration:none;">${escapeHtml(SUPPORT_EMAIL)}</a></p>
    </td>
  </tr>
</table>`
}

type ContactChannel = 'telegram' | 'whatsapp' | 'email'

function channelFrom(contactMethod?: string): ContactChannel {
  const value = (contactMethod || '').trim().toLowerCase()
  if (value.startsWith('telegram')) return 'telegram'
  if (value.startsWith('whatsapp')) return 'whatsapp'
  return 'email'
}

function reachCopy(locale: string, channel: ContactChannel): { text: string; fallback: string } {
  if (locale === 'en') {
    if (channel === 'telegram') {
      return {
        text: `Your account manager, ${MANAGER_NAME}, will reach out during business hours (10:30–20:30 UTC+8) on the Telegram account you left. Please allow messages by username so we can connect quickly.`,
        fallback: `If you prefer email or do not see our message, simply reply to this email or contact ${SUPPORT_EMAIL}.`,
      }
    }
    if (channel === 'whatsapp') {
      return {
        text: `Your account manager, ${MANAGER_NAME}, will reach out during business hours (10:30–20:30 UTC+8) on the WhatsApp number you left.`,
        fallback: `If you prefer email or do not see our message, simply reply to this email or contact ${SUPPORT_EMAIL}.`,
      }
    }
    return {
      text: `Your account manager, ${MANAGER_NAME}, will follow up with you directly in this mailbox with a tailored plan and quote.`,
      fallback: 'Feel free to reply to this email with any extra match or channel details.',
    }
  }
  if (locale === 'zh-TW') {
    if (channel === 'telegram') {
      return {
        text: `您的專屬客戶經理 ${MANAGER_NAME} 將在工作時段（UTC+8 10:30–20:30）內，優先透過您留下的 Telegram 與您聯繫。請留意陌生人訊息並允許透過用戶名私聊。`,
        fallback: '若您更偏好郵件溝通，直接回覆本郵件即可。',
      }
    }
    if (channel === 'whatsapp') {
      return {
        text: `您的專屬客戶經理 ${MANAGER_NAME} 將在工作時段（UTC+8 10:30–20:30）內，優先透過您留下的 WhatsApp 與您聯繫。`,
        fallback: '若您更偏好郵件溝通，直接回覆本郵件即可。',
      }
    }
    return {
      text: `您的專屬客戶經理 ${MANAGER_NAME} 將直接透過本郵箱與您對接方案與報價。`,
      fallback: '歡迎隨時回覆本郵件補充您的需求。',
    }
  }
  if (channel === 'telegram') {
    return {
      text: `您的专属客户经理 ${MANAGER_NAME} 将在工作时段（UTC+8 10:30–20:30）内，优先通过您留下的 Telegram 与您联系。请留意陌生人消息并允许通过用户名发起私聊。`,
      fallback: '若您更偏好邮件沟通，直接回复本邮件即可。',
    }
  }
  if (channel === 'whatsapp') {
    return {
      text: `您的专属客户经理 ${MANAGER_NAME} 将在工作时段（UTC+8 10:30–20:30）内，优先通过您留下的 WhatsApp 与您联系。`,
      fallback: '若您更偏好邮件沟通，直接回复本邮件即可。',
    }
  }
  return {
    text: `您的专属客户经理 ${MANAGER_NAME} 将直接通过本邮箱与您对接方案与报价。`,
    fallback: '欢迎随时回复本邮件补充您的需求。',
  }
}

function copyFor(locale: string, channel: ContactChannel): MailCopy {
  const reach = reachCopy(locale, channel)
  const tgTextLine = SUPPORT_TG ? `\nTelegram: @${SUPPORT_TG}` : ''

  if (locale === 'en') {
    const text = `Dear Customer,

Thank you for contacting ${BRAND_NAME}. We have received your enquiry and are preparing your tailored quote.

${reach.text}${tgTextLine}
Email: ${SUPPORT_EMAIL}

${reach.fallback}

Best regards,
${BRAND_NAME} Support
`
    const html = wrapHtml(
      locale,
      `<p style="margin:0 0 16px 0;">Dear Customer,</p>
<p style="margin:0 0 16px 0;">Thank you for contacting ${BRAND_NAME}. We have received your enquiry and are preparing your tailored quote.</p>
<p style="margin:0 0 16px 0;">${escapeHtml(reach.text)}</p>
${contactBlockHtml(locale)}
<p style="margin:0 0 16px 0;">${escapeHtml(reach.fallback)}</p>
<p style="margin:24px 0 0 0;">Best regards,<br /><strong>${BRAND_NAME} Support</strong></p>`
    )
    return { subject: `We have received your enquiry · ${BRAND_NAME}`, text, html }
  }

  if (locale === 'zh-TW') {
    const text = `尊敬的客戶，您好：

感謝您聯繫 ${BRAND_NAME}。我們已收到您的諮詢，正在為您準備對應方案與報價。

${reach.text}${tgTextLine}
郵箱：${SUPPORT_EMAIL}

${reach.fallback}

${BRAND_NAME} 客戶支援
`
    const html = wrapHtml(
      locale,
      `<p style="margin:0 0 16px 0;">尊敬的客戶，您好：</p>
<p style="margin:0 0 16px 0;">感謝您聯繫 ${BRAND_NAME}。我們已收到您的諮詢，正在為您準備對應方案與報價。</p>
<p style="margin:0 0 16px 0;">${escapeHtml(reach.text)}</p>
${contactBlockHtml(locale)}
<p style="margin:0 0 16px 0;">${escapeHtml(reach.fallback)}</p>
<p style="margin:24px 0 0 0;"><strong>${BRAND_NAME} 客戶支援</strong></p>`
    )
    return { subject: `已收到您的諮詢 · ${BRAND_NAME}`, text, html }
  }

  const text = `尊敬的客户，您好：

感谢您联系 ${BRAND_NAME}。我们已收到您的咨询，正在为您准备对应方案与报价。

${reach.text}${tgTextLine}
邮箱：${SUPPORT_EMAIL}

${reach.fallback}

${BRAND_NAME} 客户支持
`
  const html = wrapHtml(
    locale,
    `<p style="margin:0 0 16px 0;">尊敬的客户，您好：</p>
<p style="margin:0 0 16px 0;">感谢您联系 ${BRAND_NAME}。我们已收到您的咨询，正在为您准备对应方案与报价。</p>
<p style="margin:0 0 16px 0;">${escapeHtml(reach.text)}</p>
${contactBlockHtml(locale)}
<p style="margin:0 0 16px 0;">${escapeHtml(reach.fallback)}</p>
<p style="margin:24px 0 0 0;"><strong>${BRAND_NAME} 客户支持</strong></p>`
  )
  return { subject: `已收到您的咨询 · ${BRAND_NAME}`, text, html }
}

export async function sendLeadConfirmation(input: {
  to: string
  locale?: string
  contactMethod?: string
}): Promise<{ sent: boolean; error?: string }> {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!host || !user || !pass) {
    console.warn('SMTP 未配置，跳过确认信')
    return { sent: false, error: 'missing_smtp' }
  }

  const port = Number(process.env.SMTP_PORT || 465)
  const locale = input.locale === 'en' || input.locale === 'zh-TW' ? input.locale : 'zh'
  const copy = copyFor(locale, channelFrom(input.contactMethod))
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  })

  try {
    await transporter.sendMail({
      from: `${BRAND_NAME} Support <${user}>`,
      to: input.to,
      replyTo: SUPPORT_EMAIL,
      envelope: { from: user, to: input.to },
      subject: copy.subject,
      text: copy.text,
      html: copy.html,
    })
    return { sent: true }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'send_failed'
    console.error('确认信发送失败:', message)
    return { sent: false, error: message }
  }
}
