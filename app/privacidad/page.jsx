import Link from "next/link";
import { WHATSAPP } from "../../src/datos/catalogo";
import { LEGAL, PRIVACIDAD_REVISADA } from "../../src/datos/legal";

export const metadata = {
  title: "Política de privacidad | Montaña Orgánica",
  description:
    "Qué pasa con tus datos cuando escribes a Montaña Orgánica desde esta página y cómo pedir que se borren.",
  alternates: { canonical: "/privacidad" },
};

const revisada = new Intl.DateTimeFormat("es-PE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${PRIVACIDAD_REVISADA}T12:00:00Z`));

const TERCEROS = [
  {
    nombre: "WhatsApp (Meta)",
    uso: "Recibe tu número y la conversación, solo si decides escribirnos por ahí. Estados Unidos.",
  },
  {
    nombre: "Google",
    uso: "Muestra el mapa y el video de YouTube. Al cargarlos recibe tu dirección IP y datos de tu navegador. Estados Unidos.",
  },
  {
    nombre: "Vercel",
    uso: "Aloja esta página. Sus registros técnicos incluyen la dirección IP de cada visita. Estados Unidos.",
  },
];

/**
 * La marca es peruana: rige la Ley 29733, no la chilena. Los plazos salen del
 * artículo 69 de su reglamento (D. S. 016-2024-JUS).
 */
export default function Privacidad() {
  const canal = LEGAL.correo ? (
    <a href={`mailto:${LEGAL.correo}`}>{LEGAL.correo}</a>
  ) : (
    <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer noopener">
      nuestro WhatsApp
    </a>
  );

  return (
    <main className="piso legal" data-piso="chala">
      <div className="limite">
        <p className="legal-volver">
          <Link href="/">Volver a Montaña Orgánica</Link>
        </p>
        <h1 className="zona">Política de privacidad</h1>
        <p className="legal-fecha">Revisada el {revisada}</p>
        <p className="parrafo-guia">
          Esta página no guarda lo que escribes en el formulario. Prepara tu mensaje y
          abre WhatsApp o tu correo para que tú decidas si lo envías.
        </p>

        <h2>Quién es responsable de tus datos</h2>
        <p>
          {LEGAL.razonSocial ?? LEGAL.nombre}
          {LEGAL.ruc && `, RUC ${LEGAL.ruc}`}, {LEGAL.domicilio ?? "Lima, Perú"}. Para
          cualquier consulta sobre tus datos, escríbenos a {canal}.
        </p>

        <h2>Qué datos recibimos</h2>
        <ul>
          <li>
            <b>Si nos escribes:</b> tu nombre y tu mensaje, que son necesarios para
            responderte, y tu teléfono y correo si los agregas. Los recibimos cuando
            envías el mensaje desde WhatsApp o desde tu correo.
          </li>
          <li>
            <b>Al visitar la página:</b> dirección IP, fecha y tipo de navegador. Los
            registra el servicio que la aloja, para que funcione y para protegerla.
          </li>
        </ul>
        <p>
          No te pedimos datos de salud. Si nos cuentas una alergia o una condición para
          elegir un producto, comparte solo lo necesario.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Para responder tu consulta y atender tu pedido. Solo te enviaremos novedades si
          las pides, y puedes dejar de recibirlas cuando quieras. Si no nos das tus datos,
          puedes ver la página igual, pero no podremos responderte.
        </p>

        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          {LEGAL.retencionMeses
            ? `Borramos las conversaciones a los ${LEGAL.retencionMeses} meses. `
            : "Guardamos la conversación mientras sirva para atenderte. "}
          Puedes pedir que la borremos antes. Si compras, conservamos los datos de esa
          venta durante los plazos que exigen las normas tributarias.
        </p>

        <h2>Quién más los recibe</h2>
        <p>Estos servicios operan fuera del Perú, así que tus datos pueden salir del país.</p>
        <dl className="legal-terceros">
          {TERCEROS.map(({ nombre, uso }) => (
            <div key={nombre}>
              <dt>{nombre}</dt>
              <dd>{uso}</dd>
            </div>
          ))}
        </dl>

        <h2>Cookies y datos en tu navegador</h2>
        <p>
          Esta página no instala cookies propias, no mide visitas y no muestra publicidad.
          Solo guarda en tu navegador que ya viste el aviso de almacenamiento. El mapa y el
          video se rigen por la{" "}
          <a
            href="https://policies.google.com/privacy?hl=es-419"
            target="_blank"
            rel="noreferrer noopener"
          >
            política de privacidad de Google
          </a>
          .
        </p>

        <h2>Tus derechos</h2>
        <p>
          La Ley 29733 te permite saber qué datos tuyos tenemos, corregirlos, pedir que los
          borremos, oponerte a que los usemos y retirar tu consentimiento. Escribe a{" "}
          {canal} y cuéntanos qué necesitas.
        </p>
        <p>
          Respondemos en un máximo de 20 días si pides acceder a tus datos y de 10 días si
          pides corregirlos, borrarlos u oponerte. Si no lo hacemos, puedes reclamar ante
          la Autoridad Nacional de Protección de Datos Personales del Perú.
        </p>

        <h2>Cambios en esta política</h2>
        <p>
          Si cambia lo que hacemos con tus datos, actualizaremos esta página y su fecha.
        </p>
      </div>
    </main>
  );
}
