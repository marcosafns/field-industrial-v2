import { FieldLogo } from './brand/FieldMark'
import { company, nav, social } from '../data/content'
import { services } from '../data/servicos'
import { navHref } from '../lib/routing'
import { SocialIcon } from './ui/primitives'

export function Footer({ path }: { path: string }) {
  return (
    <footer className="relative border-t border-white/10 bg-ink">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <a href={path === '/' ? '#topo' : '/'} aria-label="Field Industrial — início">
              <FieldLogo height="3rem" />
            </a>
            <p className="mt-6 max-w-[24rem] text-[14px] leading-relaxed text-silver-300">
              {company.name} – {company.signature}
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Seções do site">
            <span className="label-tech text-silver-400">Navegação</span>
            <ul className="mt-5 flex flex-col gap-2.5">
              {nav.map((n) => (
                <li key={n.label}>
                  <a
                    href={navHref(n, path)}
                    className="text-[14px] text-silver-300 transition-colors hover:text-white"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Serviços">
            <span className="label-tech text-silver-400">Serviços</span>
            <ul className="mt-5 flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={s.path}
                    className="text-[14px] text-silver-300 transition-colors hover:text-white"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <span className="label-tech text-silver-400">Contato</span>
            <ul className="mt-5 flex flex-col gap-2.5 text-[14px]">
              <li>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="link-underline text-silver-200">
                  {company.phone} · WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="link-underline text-silver-200">
                  {company.email}
                </a>
              </li>
              <li className="text-silver-300">
                {company.street}
                <br />
                {company.city} · {company.zip}
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Field Industrial no ${s.name}`}
                  className="group grid h-9 w-9 place-items-center border border-white/15 transition-colors duration-400 hover:border-accent hover:bg-accent"
                >
                  <SocialIcon name={s.name} className="h-3.5 w-3.5 text-white" />
                </a>
              ))}
              <span className="label-tech ml-2 text-silver-400">{company.handle}</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="label-tech text-silver-400" suppressHydrationWarning>
            © {new Date().getFullYear()} {company.name} — Todos os direitos reservados
          </p>
          <p className="label-tech leading-relaxed text-silver-400">{company.legalLine}</p>
        </div>
      </div>
    </footer>
  )
}
