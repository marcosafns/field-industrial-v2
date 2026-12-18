import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { FieldLogo, FieldMark } from './brand/FieldMark'
import { company, cta, nav, social } from '../data/content'
import { useActiveSection, useScrollProgress } from '../lib/hooks'
import { navHref } from '../lib/routing'
import { ArrowIcon, SocialIcon, WhatsAppIcon } from './ui/primitives'

type NavItem = (typeof nav)[number]

/** Seções da home observadas para o destaque do menu */
const SECTION_IDS = ['empresa', 'ponta-a-ponta', 'servicos', 'cases', 'metodo', 'filosofia', 'contato']

function isActive(item: NavItem, path: string, section: string | null) {
  if (path === '/') return section !== null && (item.tracks as readonly string[]).includes(section)
  return 'prefix' in item && path.startsWith(item.prefix)
}

/* ------------------------------------------------------------------
   Barra utilitária — dados de contato no topo da página (só desktop).
   Recolhe assim que a leitura começa, devolvendo altura ao conteúdo.
   ------------------------------------------------------------------ */

function UtilityBar({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className="hidden overflow-hidden border-b border-white/8 transition-[height,opacity] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:block"
      style={{ height: collapsed ? 0 : 38, opacity: collapsed ? 0 : 1 }}
      aria-hidden={collapsed}
    >
      <div className="shell flex h-[38px] items-center justify-between gap-8">
        <span className="label-tech flex items-center gap-2.5 text-silver-400">
          <span aria-hidden className="h-1 w-1 shrink-0 bg-accent" />
          {company.city}
        </span>

        <div className="flex items-center gap-8">
          <a
            href={company.phoneHref}
            tabIndex={collapsed ? -1 : undefined}
            className="label-tech text-silver-300 transition-colors duration-300 hover:text-white"
          >
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            tabIndex={collapsed ? -1 : undefined}
            className="label-tech text-silver-300 transition-colors duration-300 hover:text-white"
          >
            {company.email}
          </a>
          <span className="flex items-center gap-4">
            {social.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={collapsed ? -1 : undefined}
                aria-label={`Field Industrial no ${s.name}`}
                className="text-silver-400 transition-colors duration-300 hover:text-white"
              >
                <SocialIcon name={s.name} className="h-3.5 w-3.5" />
              </a>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------
   Item de navegação — rótulo e régua que se desenha
   ------------------------------------------------------------------ */

function NavLink({ item, href, active }: { item: NavItem; href: string; active: boolean }) {
  return (
    <a
      href={href}
      aria-current={active ? 'true' : undefined}
      className="group relative flex flex-col justify-end pt-1 pb-2"
    >
      <span
        className={`text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-400 ${
          active ? 'text-white' : 'text-silver-300 group-hover:text-white'
        }`}
      >
        {item.label}
      </span>

      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </a>
  )
}

/* ------------------------------------------------------------------ */

export function Header({ path }: { path: string }) {
  const isHome = path === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const section = useActiveSection(SECTION_IDS, isHome)
  const progress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.dataset.locked = menu ? 'true' : 'false'
    document.body.dataset.menu = menu ? 'open' : 'closed'
  }, [menu])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const compact = scrolled && !menu

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`relative transition-[background-color,backdrop-filter] duration-500 ${
            compact || menu || !isHome
              ? 'bg-ink/88 backdrop-blur-2xl'
              : 'bg-gradient-to-b from-ink/80 to-transparent'
          }`}
        >
          <UtilityBar collapsed={compact} />

          <div
            className="shell flex items-center justify-between gap-6 transition-[height] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ height: compact ? 62 : 78 }}
          >
            <a
              href={isHome ? '#topo' : '/'}
              aria-label="Field Industrial — início"
              className="group shrink-0 transition-opacity duration-300 hover:opacity-85"
            >
              <FieldLogo
                height={compact ? '2rem' : '2.4rem'}
                className="transition-[height,font-size] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </a>

            <nav className="hidden items-stretch gap-8 self-stretch lg:flex" aria-label="Principal">
              {nav.map((item) => (
                <NavLink
                  key={item.label}
                  item={item}
                  href={navHref(item, path)}
                  active={isActive(item, path, section)}
                />
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative hidden overflow-hidden border border-white/20 bevel-sm px-5 py-2.5 transition-colors duration-500 hover:border-accent sm:block"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <span className="label-tech relative z-10 flex items-center gap-2.5 text-white">
                  {cta.whatsappShort}
                  <ArrowIcon className="h-[8px] w-[13px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </span>
              </a>

              <button
                onClick={() => setMenu((v) => !v)}
                aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menu}
                aria-controls="menu-celular"
                className="group relative grid h-10 w-10 place-items-center border border-white/18 transition-colors duration-300 hover:border-accent lg:hidden"
              >
                <span className="flex flex-col items-center gap-[5px]">
                  <span
                    className={`block h-px w-[18px] bg-white transition-transform duration-300 ${
                      menu ? 'translate-y-[6px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-px w-[18px] bg-white transition-opacity duration-200 ${
                      menu ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`block h-px w-[18px] bg-white transition-transform duration-300 ${
                      menu ? '-translate-y-[6px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Fio inferior: régua discreta + avanço da leitura */}
          <div
            className="absolute inset-x-0 bottom-0 h-px transition-colors duration-500"
            style={{ background: compact || menu ? 'rgba(255,255,255,0.10)' : 'transparent' }}
          >
            <div
              className="h-full origin-left bg-accent transition-opacity duration-500"
              style={{
                transform: `scaleX(${progress})`,
                opacity: compact ? 1 : 0,
                willChange: 'transform',
              }}
            />
          </div>
        </div>
      </header>

      {/* Menu em tela cheia (celular) — abre em 0,25 s */}
      <AnimatePresence>
        {menu && (
          <motion.div
            id="menu-celular"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[78px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div aria-hidden className="grid-field absolute inset-0 opacity-25" />
            <FieldMark
              variant="mono"
              className="pointer-events-none absolute -right-10 bottom-8 h-[46vh] w-auto text-white opacity-[0.05]"
            />

            <nav className="shell relative z-10 flex flex-1 flex-col justify-center" aria-label="Principal">
              {nav.map((item) => {
                const active = isActive(item, path, section)
                return (
                  <a
                    key={item.label}
                    href={navHref(item, path)}
                    onClick={() => setMenu(false)}
                    aria-current={active ? 'true' : undefined}
                    className="group flex items-baseline gap-4 border-b border-white/8 py-4"
                  >
                    <span
                      className={`display transition-transform duration-300 group-hover:translate-x-2 ${
                        active ? 'text-accent' : 'text-white'
                      }`}
                      style={{ fontSize: 'clamp(1.6rem,7vw,2.5rem)' }}
                    >
                      {item.label}
                    </span>
                  </a>
                )
              })}
            </nav>

            <div className="shell relative z-10 flex flex-col gap-4 pb-10">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="label-tech flex items-center justify-between gap-3 bg-accent px-5 py-4 text-white bevel-sm"
              >
                <span className="flex items-center gap-3">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {cta.whatsapp}
                </span>
                <ArrowIcon className="h-[9px] w-[15px] shrink-0" />
              </a>
              <div className="flex flex-col gap-1 pt-1">
                <a href={company.phoneHref} className="text-[17px] text-white">
                  {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="text-[14px] text-silver-300">
                  {company.email}
                </a>
                <span className="label-tech mt-2 text-silver-400">{company.city}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
