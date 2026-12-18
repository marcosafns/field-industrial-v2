/**
 * Google Analytics 4 — eventos de conversão.
 *
 * O gtag só é carregado quando o build recebe o ID de medição
 * (GA_MEASUREMENT_ID, ver scripts/prerender.mjs). Os cliques em qualquer
 * link de WhatsApp ("Solicitar orçamento pelo WhatsApp") e de e-mail
 * ("Enviar e-mail") viram eventos; no GA4, marque `whatsapp_click` e
 * `email_click` como eventos-chave (conversões).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function initAnalytics() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement)?.closest?.('a') as HTMLAnchorElement | null
    if (!a || !window.gtag) return
    const href = a.getAttribute('href') ?? ''
    const params = {
      link_text: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 100),
      page_path: location.pathname,
    }
    if (href.includes('wa.me/')) window.gtag('event', 'whatsapp_click', params)
    else if (href.startsWith('mailto:')) window.gtag('event', 'email_click', params)
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}
