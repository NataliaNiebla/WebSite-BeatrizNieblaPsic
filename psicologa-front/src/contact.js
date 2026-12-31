// Número confirmado; solo dígitos, con código de país.
export const whatsappNumber = '5216181718732'
export const instagramUrl = 'https://www.instagram.com/psic.beatriznblaa/'
export const facebookUrl = 'https://www.facebook.com/p/Beatriz-Niebla-Psic%C3%B3loga-61570845916849/'
export const doctoraliaUrl = 'https://www.doctoralia.com.mx/perfil/beatriz-adriana-niebla-rodriguez'

export function whatsappUrl(number = whatsappNumber) {
  if (!/^[1-9]\d{7,14}$/.test(number)) return null
  const message = 'Hola, me gustaría recibir información para agendar una sesión.'
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
