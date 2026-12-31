# Preparación de migración a Cloudflare Pages

Este documento describe el procedimiento; no autoriza publicaciones ni cambios de DNS.

## Desarrollo y comprobación

Usar Node 24 (ver `.nvmrc`), ejecutar `npm ci`, `npm test`, `npm run lint` y `npm run build` desde `psicologa-front`. El número público y las redes están en `src/contact.js`; comprobar el enlace de WhatsApp desde un teléfono y enviar un mensaje de prueba solamente con autorización y sin datos clínicos. El sitio abre WhatsApp, pero no puede comprobar que la persona haya enviado el mensaje.

## Vista previa (requiere aprobación previa)

1. Recuperar acceso a GitHub y verificar que la cuenta es NataliaNiebla y el repositorio es NataliaNiebla/WebSite-BeatrizNieblaPsic; consultar al propietario de nuevo antes de utilizar cualquier otra cuenta. Revisar historial, datos y permisos antes de cualquier push.
2. Crear o utilizar una cuenta de Cloudflare bajo el control de la propietaria. Con autorización, conectar únicamente el repositorio correcto y publicar una rama de vista previa. Configuración: raíz `psicologa-front`, compilación `npm run build`, salida `dist`, Node 24 mediante `.nvmrc` (o `NODE_VERSION=24` en Pages).
3. Revisar la URL `pages.dev`, móvil y escritorio, enlaces y accesibilidad, y confirmar con el teléfono de destino que WhatsApp recibe una prueba. Comprobar que la URL de vista previa no sea indexada; el canonical está dirigido al dominio de producción.

## Dominio y DNS (requiere aprobación separada)

Para usar el dominio raíz en Pages, Cloudflare exige agregarlo como zona y delegar sus nameservers a Cloudflare. Spaceship continúa como registrador. Primero inventariar y copiar todos los registros actuales, especialmente MX, SPF, DKIM, DMARC y verificaciones, y revisar DNSSEC. No sustituir la delegación hasta que se haya verificado el inventario y exista autorización. Los dos nameservers concretos los asigna Cloudflare al crear la zona: no deben inventarse. Agregar el dominio raíz al proyecto Pages y seguir sus instrucciones para crear el registro correspondiente. Para `www`, registrar el subdominio en Pages y usar el CNAME que proporcione el panel. Definir una redirección canónica de `www` al dominio raíz y comprobar HTTPS, certificado, correo y propagación después del cambio.

No detener ni eliminar EC2, DNS ni otros recursos AWS hasta tener autorización expresa, copia de seguridad e inventario y verificar que no son necesarios. El alojamiento y la renovación del dominio tienen condiciones y costes separados.

Referencia: https://developers.cloudflare.com/pages/configuration/custom-domains/
