import { company, cta } from '../data/content'
import { WhatsAppIcon } from './ui/primitives'

/** Botão flutuante de WhatsApp — canto inferior direito, em todas as páginas. */
export function WhatsAppFab() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={cta.whatsapp}
      title={cta.whatsapp}
      className="whatsapp-fab group fixed right-4 bottom-4 z-30 grid h-14 w-14 place-items-center bg-accent text-white shadow-[0_10px_30px_-8px_rgba(239,90,24,0.6)] bevel-sm transition-transform duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
