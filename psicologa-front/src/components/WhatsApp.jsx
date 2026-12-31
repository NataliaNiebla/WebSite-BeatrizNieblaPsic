import { whatsappUrl } from '../contact.js'

export default function WhatsApp() {
  const url = whatsappUrl()
  if (!url) return null
  return <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp para solicitar información" className="fixed bottom-5 right-5 z-40 bg-verde-salvia text-texto-carbon font-bold px-5 py-3 rounded-full border-2 border-texto-carbon shadow-[4px_4px_0px_rgba(26,26,26,1)]">WhatsApp</a>
}
