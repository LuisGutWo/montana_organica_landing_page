# Registro de datos personales: Montaña Orgánica

**Actualizado:** 28-12-2026. **Responsable:** Montaña Orgánica (razón social, RUC y domicilio pendientes).

Marca peruana: rige la **Ley 29733** y su reglamento (D. S. 016-2024-JUS, vigente desde el 31-03-2025), no la Ley 21.719 de Chile. Borrador técnico: lo valida un abogado del Perú. Fuente: [compendio oficial de la ANPD, diciembre de 2025](https://cdn.www.gob.pe/uploads/document/file/9231033/7575393-compendio_proteccion_datos_personales.pdf), artículo 18 de la ley y 69 del reglamento.

| Tratamiento | Datos | Para qué | Quién los recibe | País | Conservación |
|---|---|---|---|---|---|
| Formulario | Nombre, mensaje; opcionales: teléfono y correo | Preparar el mensaje | Nadie: se arma en el navegador y abre WhatsApp o el correo | No aplica | No se guarda |
| WhatsApp, correo y teléfono | Contacto y conversación | Responder y atender pedidos | La marca y Meta | Estados Unidos | **Por acordar** |
| Novedades por WhatsApp | Número | Enviar novedades a quien las pide | La marca y Meta | Estados Unidos | Hasta que pida la baja |
| Mapa y video | Dirección IP y navegador | Mostrarlos | Google | Estados Unidos | Según Google |
| Alojamiento | Dirección IP y datos técnicos | Funcionamiento y seguridad | Vercel | Estados Unidos | Según Vercel |

Sin cookies propias ni medición (comprobado el 28-12-2026 en el sitio publicado). En `localStorage`, solo la clave `mo-aviso-almacenamiento`.

## Pendientes

- [ ] Razón social, RUC, domicilio y plazo de conservación (`src/datos/legal.js`)
- [ ] Preguntar al abogado por la inscripción del banco de datos en el Registro Nacional y por la comunicación del flujo transfronterizo
- [ ] **Correo que funcione.** `montanaorganica.pe` no existe (DNS consultado el 28-12-2026), así que `info@montanaorganica.pe` no recibe nada y cualquiera podría registrar el dominio y recibir esos mensajes. Corregirlo en `Contacto.jsx` y `src/datos/legal.js`, y la dirección canónica de `app/layout.jsx`
- [ ] **Confirmar el WhatsApp.** El sitio usa 960 147 **5**97 en WhatsApp y 960 147 **8**97 en el teléfono: puede ser un error de tipeo
- [ ] Si el formulario pasa a enviar por una API: actualizar antes la política y el aviso
