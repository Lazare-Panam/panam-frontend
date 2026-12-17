// WhatsApp's official "Click to Chat" format: full international number, no +, no leading 0, no spaces.
// 07369 243459 (UK) -> +44 7369 243459 -> 447369243459
const WHATSAPP_NUMBER = "447369243459"

export const WHATSAPP_GREEN = "#25D366"

// wa.me answers with a 302 to this URL; linking here directly avoids the redirect (flagged by SEO audits)
export const whatsAppUrl = (message: string) => `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`
