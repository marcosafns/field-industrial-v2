import { Fragment } from 'react'
import { company, contact, cta, social } from '../../data/content'
import { ActionLink, Fade, Headline, SectionRule } from '../ui/primitives'

export function Contact() {
  return (
    <section id="contato" className="relative isolate overflow-hidden bg-ink">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, #05080C 0%, rgba(4,16,31,0.86) 42%, rgba(5,8,12,0.96) 100%)',
        }}
      />
      <div aria-hidden className="grid-field absolute inset-0 -z-10 opacity-25" />

      {/* Divisa em galão — device gráfico da apresentação institucional */}
      <svg
        aria-hidden
        viewBox="0 0 400 900"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-full w-[46%] lg:block"
        fill="none"
      >
        <path d="M40 -60 L400 450 L40 960" stroke="#EF5A18" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M120 -60 L480 450 L120 960" stroke="#8B95A1" strokeOpacity="0.16" strokeWidth="1" />
        <path d="M200 -60 L560 450 L200 960" stroke="#8B95A1" strokeOpacity="0.09" strokeWidth="1" />
      </svg>

      <div className="shell relative py-24 sm:py-32 lg:py-40">
        <SectionRule label={contact.kicker} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-white">
              <Headline lines={contact.headline} size="clamp(2.1rem, 5vw, 4.5rem)" />
            </h2>

            <Fade>
              <p className="lede mt-8 max-w-[38rem] text-silver-300">{contact.text}</p>
            </Fade>

            <Fade>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <ActionLink href={company.whatsapp} external icon="whatsapp" className="justify-center">
                  {cta.whatsapp}
                </ActionLink>
                <ActionLink
                  href={`mailto:${company.email}`}
                  variant="ghost"
                  className="justify-center text-white"
                >
                  {cta.email}
                </ActionLink>
              </div>
            </Fade>
          </div>

          {/* Ficha de contato */}
          <Fade className="lg:col-span-5">
            <div className="relative border border-white/12 bg-graphite/70 backdrop-blur-md bevel-tr">
              <div className="border-b border-white/10 px-7 py-5 sm:px-9">
                <span className="label-tech text-silver-300">Canais diretos</span>
              </div>

              <ul>
                <li className="border-b border-white/8 px-7 py-5 sm:px-9">
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-[15px] text-white"
                  >
                    {company.phone} · WhatsApp
                  </a>
                </li>
                <li className="border-b border-white/8 px-7 py-5 sm:px-9">
                  <a href={`mailto:${company.email}`} className="link-underline text-[15px] break-all text-white">
                    {company.email}
                  </a>
                </li>
                <li className="border-b border-white/8 px-7 py-5 text-[15px] text-white sm:px-9">
                  <address className="not-italic">
                    {company.address.split(' · ').map((part, i) => (
                      <Fragment key={part}>
                        {i > 0 && ' · '}
                        <span className="whitespace-nowrap">{part}</span>
                      </Fragment>
                    ))}
                  </address>
                </li>
                <li className="border-b border-white/8 px-7 py-5 text-[15px] text-white sm:px-9">
                  {company.handle}
                  {social.map((s) => (
                    <span key={s.name}>
                      {' · '}
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        {s.name}
                      </a>
                    </span>
                  ))}
                </li>
              </ul>

              <div className="px-7 py-6 sm:px-9">
                <span className="label-tech block text-silver-300">Registro</span>
                <p className="mt-2 text-[13px] leading-relaxed text-silver-300">
                  {company.legal}
                  <br />
                  CNPJ {company.cnpj} · {company.crea}
                </p>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
