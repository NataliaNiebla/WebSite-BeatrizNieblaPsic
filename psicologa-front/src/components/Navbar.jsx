import { useState } from 'react'

const links = [['#inicio', 'Inicio'], ['#sobre-mi', 'Sobre Mí'], ['#servicios', 'Servicios'], ['#FAQ', 'FAQ'], ['#contacto', 'Contacto']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Navegación principal" className="fixed top-0 left-0 w-full bg-fondo-principal/95 backdrop-blur-md z-50 border-b border-linea-grid">
      <div className="w-full px-4 md:px-8 py-4 flex justify-between items-center gap-3">
        <a href="#inicio" className="font-serif font-bold text-xl md:text-2xl text-texto-carbon">Psic. Beatriz Niebla</a>
        <div className="hidden lg:flex gap-8 font-semibold text-gray-700">{links.map(([href, label]) => <a key={href} href={href} className="hover:text-rosa-pastel">{label}</a>)}</div>
        <a href="#contacto" className="hidden lg:inline-block bg-verde-salvia text-texto-carbon font-bold px-6 py-2.5 rounded-full border-2 border-texto-carbon shadow-[2px_2px_0px_rgba(26,26,26,1)]">Contacto</a>
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="lg:hidden bg-verde-salvia border-2 border-texto-carbon rounded-full px-4 py-2 font-bold">{open ? 'Cerrar' : 'Menú'}</button>
      </div>
      {open && <div id="mobile-menu" className="lg:hidden px-6 pb-5 flex flex-col gap-4 font-semibold">{links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</div>}
    </nav>
  )
}
