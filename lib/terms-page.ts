import type { AppLocale } from "@/i18n/routing";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const COPY = {
  en: {
    title: "Terms and Conditions | Reddy Dental",
    description:
      "Terms for using the Reddy Dental website and for receiving text messages about appointments and dental care.",
    footer: "Terms and Conditions »",
    main: `
      <div class="bg-tertiary px-sm py-md flex justify-center">
        <article class="privacy-copy max-w-content w-full font-body font-[300] normal-case text-[16px] text-tertiary">
          <h1 class="font-title font-[400] text-[32px] mb-4">Terms and Conditions</h1>
          <p>These terms apply to the website of Reddy Dental, 6751 1st Ave S, St. Petersburg, FL 33707, and to text messages from the practice. Using the site or opting in to texts means you agree to these terms. Dental treatment is not conditioned on agreeing to receive text messages.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Text message program</h2>
          <p>Reddy Dental may send text messages about appointments, reminders, scheduling, and other messages related to your dental care. Message frequency varies. Message and data rates may apply.</p>
          <p>Reply STOP to cancel text messages. Reply HELP for help, or call the office at <a href="tel:727-377-3339">727-377-3339</a>. Consent to receive texts is not a condition of purchasing any goods or services, or of receiving dental care.</p>
          <p>Mobile information and text-message opt-in data will not be shared with third parties or affiliates for marketing or promotional purposes. See the <a href="/privacy/">Privacy Policy</a> for how the practice handles information collected on this site.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Website</h2>
          <p>The information on this site is for general information about the practice. It is not a diagnosis or a substitute for an exam. Appointment requests sent through the site are requests only. The office confirms appointments separately.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Contact</h2>
          <p>Questions about these terms can be sent to the office at <a href="tel:727-377-3339">727-377-3339</a> or at 6751 1st Ave S, St. Petersburg, FL 33707.</p>
        </article>
      </div>`,
  },
  es: {
    title: "Términos y condiciones | Reddy Dental",
    description:
      "Términos de uso del sitio de Reddy Dental y de los mensajes de texto sobre citas y atención dental.",
    footer: "Términos y condiciones »",
    main: `
      <div class="bg-tertiary px-sm py-md flex justify-center">
        <article class="privacy-copy max-w-content w-full font-body font-[300] normal-case text-[16px] text-tertiary">
          <h1 class="font-title font-[400] text-[32px] mb-4">Términos y condiciones</h1>
          <p>Estos términos se aplican al sitio web de Reddy Dental, 6751 1st Ave S, St. Petersburg, FL 33707, y a los mensajes de texto del consultorio. Usar el sitio o aceptar recibir mensajes de texto significa que usted acepta estos términos. La atención dental no está condicionada a aceptar mensajes de texto.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Programa de mensajes de texto</h2>
          <p>Reddy Dental puede enviar mensajes de texto sobre citas, recordatorios, programación y otros asuntos relacionados con su atención dental. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos.</p>
          <p>Responda STOP para cancelar los mensajes de texto. Responda HELP para obtener ayuda, o llame al consultorio al <a href="tel:727-377-3339">727-377-3339</a>. El consentimiento para recibir mensajes de texto no es una condición para comprar bienes o servicios, ni para recibir atención dental.</p>
          <p>La información de teléfono móvil y los datos de suscripción a mensajes de texto no se compartirán con terceros o afiliados con fines de marketing o promoción. Consulte la <a href="/privacy/">Política de privacidad</a> para saber cómo el consultorio trata la información recopilada en este sitio.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Sitio web</h2>
          <p>La información de este sitio es información general sobre el consultorio. No es un diagnóstico ni sustituye una revisión. Las solicitudes de cita enviadas por el sitio son solo solicitudes. El consultorio confirma las citas por separado.</p>
          <h2 class="font-title font-[400] text-[22px] mt-8 mb-2">Contacto</h2>
          <p>Las preguntas sobre estos términos pueden enviarse al consultorio al <a href="tel:727-377-3339">727-377-3339</a> o a 6751 1st Ave S, St. Petersburg, FL 33707.</p>
        </article>
      </div>`,
  },
} as const;

function absolutizeRootUrls(html: string): string {
  return html
    .replace(
      /(\b(?:href|src)\s*=\s*)(["'])(?!(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#|data:))([^"']*)\2/gi,
      (_match, prefix: string, quote: string, url: string) =>
        `${prefix}${quote}/${url.replace(/^\.\//, "")}${quote}`,
    )
    .replace(
      /url\((['"]?)(?!(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#|data:))([^)'"]+)\1\)/gi,
      (_match, quote: string, url: string) =>
        `url(${quote}/${url.replace(/^\.\//, "")}${quote})`,
    );
}

export function buildTermsDocument(homeHtml: string, locale: AppLocale): string {
  const copy = locale === "es" ? COPY.es : COPY.en;
  const navEnd = homeHtml.indexOf("</nav>");
  const mainEnd = homeHtml.indexOf("</main>");
  let html = homeHtml;
  if (navEnd !== -1 && mainEnd > navEnd) {
    html = `${homeHtml.slice(0, navEnd + "</nav>".length)}\n${copy.main}\n${homeHtml.slice(mainEnd)}`;
  }
  html = html
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(copy.title)}</title>`)
    .replace(
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']/i,
      `<meta name="description" content="${escapeHtml(copy.description)}"`,
    );
  return absolutizeRootUrls(html);
}

export function injectTermsLinks(html: string, locale: AppLocale): string {
  const copy = locale === "es" ? COPY.es : COPY.en;
  if (/href=["']\/terms\/["'][^>]*font-menuItems/i.test(html)) return html;
  return html.replace(
    /(<a\b[^>]*href=["']\/privacy\/["'][^>]*font-menuItems[^>]*>[\s\S]*?<\/a>)/i,
    `$1\n              <a href="/terms/" target="_self" class="block min-h-6 text-light mb-1 hover:text-primaryHover font-menuItems font-[300] capitalize text-[16px]">${copy.footer}</a>`,
  );
}
