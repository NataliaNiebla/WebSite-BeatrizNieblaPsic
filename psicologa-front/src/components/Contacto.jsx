import { whatsappUrl, instagramUrl, facebookUrl, doctoraliaUrl } from '../contact.js'

const Contacto = () => {
  const whatsapp = whatsappUrl()
  return (
    <section id="contacto" className="w-full px-6 py-24 bg-rosa-pastel/20 border-t border-linea-grid scroll-mt-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-texto-carbon mb-6">Da el primer paso hacia tu bienestar.</h2>
          <p className="text-lg text-gray-700 mb-10 leading-relaxed">Si tienes dudas sobre el proceso o quieres agendar una sesión, escríbeme. Estoy aquí para escucharte.</p>
          <div className="space-y-6 text-lg text-texto-carbon">
            <p>✉️ <a className="font-semibold underline" href="mailto:beatriz.nro@gmail.com">beatriz.nro@gmail.com</a></p>
            <p>📍 Durango, Dgo., México</p>
            <p className="flex flex-wrap gap-x-4 gap-y-2">
              <a className="underline" href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="underline" href={facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a className="underline" href={doctoraliaUrl} target="_blank" rel="noopener noreferrer">Doctoralia</a>
            </p>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="bg-white p-8 rounded-3xl border-2 border-texto-carbon shadow-[6px_6px_0px_rgba(26,26,26,1)]">
            <h3 className="text-2xl font-serif font-bold mb-4">Agenda o resuelve tus dudas</h3>
            <p className="text-gray-700 leading-relaxed mb-4">Al abrir WhatsApp podrás revisar y enviar tu mensaje directamente. Evita incluir información clínica o sensible en el primer contacto.</p>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block bg-texto-carbon text-fondo-principal font-bold text-lg px-8 py-4 rounded-xl border-2 border-texto-carbon shadow-[4px_4px_0px_rgba(193,225,193,1)]">Abrir WhatsApp</a>}
          </div>
        </div>
      </div>
    </section>
  )
}
export default Contacto
