/**
 * Entrada dos blocos — só opacidade, 0,3 s.
 *
 * O conteúdo vem visível no HTML. Depois que a página abre, apenas os
 * blocos que ainda estão abaixo da dobra são escondidos e reaparecem ao
 * entrar na tela. Quem está na primeira tela nunca pisca, e sem
 * JavaScript (ou numa captura da página inteira) tudo aparece.
 */
export function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.setAttribute('data-reveal', 'in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  )

  const vh = window.innerHeight
  document.querySelectorAll<HTMLElement>('[data-reveal=""]').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.top < vh && r.bottom > 0) return
    el.setAttribute('data-reveal', 'out')
    io.observe(el)
  })

  return () => io.disconnect()
}
