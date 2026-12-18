import { nav } from '../data/content'
import { routeByPath } from '../data/seo'

/** Normaliza o endereço: sem barra final, sem .html; desconhecido → home. */
export function resolvePath(raw: string) {
  let p = raw.split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/index$/, '/')
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return routeByPath[p] ? p : '/'
}

type NavItem = (typeof nav)[number]

/** Na home, links de seção viram âncoras locais (rolagem suave). */
export function navHref(item: NavItem, path: string) {
  return path === '/' && 'section' in item ? `#${item.section}` : item.href
}
