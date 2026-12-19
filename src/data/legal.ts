import type { Locale } from "./site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type LegalDoc = {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export type LegalDocKey = "notice" | "privacy" | "cookies";

export const legalDocs: Record<Locale, Record<LegalDocKey, LegalDoc>> = {
  es: {
    notice: {
      eyebrow: "Legal",
      title: "Aviso legal",
      description:
        "Aviso legal de nicolasramos.es: titular del sitio, objeto, propiedad intelectual, responsabilidad y legislación aplicable.",
      updated: "Última actualización: 19 de diciembre de 2026",
      sections: [
        {
          heading: "1. Titular del sitio",
          paragraphs: [
            "Este sitio web (nicolasramos.es) es titularidad de Nicolás Ramos, con domicilio en Santa Cruz de Tenerife, Islas Canarias, España (UE).",
            "Email de contacto: contacto@nicolasramos.es. Puedes escribir para cualquier asunto relativo a este aviso legal.",
          ],
        },
        {
          heading: "2. Objeto",
          paragraphs: [
            "Este sitio tiene carácter profesional e informativo: presenta los servicios de consultoría e implementación de Odoo, inteligencia artificial local y automatización, así como una selección de proyectos propios y de código abierto.",
          ],
        },
        {
          heading: "3. Propiedad intelectual",
          paragraphs: [
            "Todos los contenidos del sitio (textos, diseño, código y marca) son titularidad de Nicolás Ramos o se utilizan bajo la licencia de sus respectivos autores, salvo indicación expresa. Los proyectos de código abierto se publican bajo sus licencias originales.",
            "Las marcas y productos de terceros mencionados pertenecen a sus respectivos propietarios. Queda prohibida la reproducción total o parcial sin autorización.",
          ],
        },
        {
          heading: "4. Responsabilidad",
          paragraphs: [
            "La información se elabora con la mayor diligencia, pero no se garantiza su exactitud, vigencia o integridad. El titular no se hace responsable de los daños derivados del uso de los contenidos ni de los sitios de terceros enlazados, cuya política de privacidad es responsabilidad de sus titulares.",
          ],
        },
        {
          heading: "5. Legislación aplicable",
          paragraphs: [
            "Este aviso se rige por la legislación española y de la Unión Europea. Para cualquier controversia derivada del uso de este sitio, las partes se someten a los juzgados y tribunales de Santa Cruz de Tenerife.",
          ],
        },
      ],
    },
    privacy: {
      eyebrow: "Legal",
      title: "Política de privacidad",
      description:
        "Política de privacidad de nicolasramos.es: responsable del tratamiento, datos que se tratan, finalidad, conservación y derechos RGPD.",
      updated: "Última actualización: 19 de diciembre de 2026",
      sections: [
        {
          heading: "1. Responsable del tratamiento",
          paragraphs: [
            "Nicolás Ramos, Santa Cruz de Tenerife, Islas Canarias, España (UE). Contacto: contacto@nicolasramos.es.",
            "Este sitio se aloja en un centro de datos dentro de la Unión Europea y cumple el Reglamento General de Protección de Datos (RGPD 2016/679) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).",
          ],
        },
        {
          heading: "2. Datos que se tratan",
          paragraphs: [
            "Esta web no tiene formularios, registro ni seguimiento: no se recopilan datos de navegación, no hay cookies y no se usan scripts de analítica o medición.",
            "Los únicos datos personales que pueden existir son los que tú mismo envías al escribir un correo a contacto@nicolasramos.es (nombre, dirección de email y contenido del mensaje).",
          ],
        },
        {
          heading: "3. Finalidad y base legal",
          paragraphs: [
            "Responder a las consultas recibidas por correo electrónico (consentimiento, art. 6.1.a RGPD). No se realizan perfilado, elaboraciones de decisiones automatizadas ni cesiones con fines publicitarios.",
          ],
        },
        {
          heading: "4. Conservación",
          paragraphs: [
            "Los datos de contacto se conservan el tiempo necesario para atender la consulta y, en su caso, la relación profesional derivada.",
          ],
        },
        {
          heading: "5. Destinatarios y transferencias",
          paragraphs: [
            "No se ceden datos a terceros, salvo obligación legal. No se realizan transferencias internacionales fuera del Espacio Económico Europeo.",
          ],
        },
        {
          heading: "6. Derechos",
          paragraphs: [
            "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a contacto@nicolasramos.es. También puedes consultar el procedimiento de reclamación ante la Agencia Española de Protección de Datos (aepd.es).",
          ],
        },
      ],
    },
    cookies: {
      eyebrow: "Legal",
      title: "Política de cookies",
      description:
        "Política de cookies de nicolasramos.es: este sitio es estático y no utiliza cookies.",
      updated: "Última actualización: 19 de diciembre de 2026",
      sections: [
        {
          heading: "1. ¿Qué son las cookies?",
          paragraphs: [
            "Las cookies son pequeños archivos que un sitio web puede almacenar en tu dispositivo al visitarlo. Este sitio cumple la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI-CE) y el RGPD.",
          ],
        },
        {
          heading: "2. Cookies que utiliza este sitio",
          paragraphs: [
            "Ninguna. Es un sitio estático: no mantiene sesiones y no usa cookies técnicas, de preferencia, de análisis ni publicitarias.",
            "Tampoco incluye contenido embebido de terceros (vídeos, mapas o redes sociales) que pueda instalar sus propias cookies.",
          ],
        },
        {
          heading: "3. Configuración del navegador",
          paragraphs: [
            "Puedes bloquear o eliminar las cookies desde la configuración de tu navegador (Chrome, Safari, Firefox, Edge). Bloquearlas no afecta al funcionamiento de este sitio, ya que no depende de cookies.",
          ],
        },
        {
          heading: "4. Contacto",
          paragraphs: [
            "Para cualquier consulta sobre esta política: contacto@nicolasramos.es.",
          ],
        },
      ],
    },
  },
  en: {
    notice: {
      eyebrow: "Legal",
      title: "Legal notice",
      description:
        "Legal notice for nicolasramos.es: site owner, purpose, intellectual property, liability and applicable law.",
      updated: "Last updated: December 19, 2026",
      sections: [
        {
          heading: "1. Site owner",
          paragraphs: [
            "This website (nicolasramos.es) is owned by Nicolás Ramos, based in Santa Cruz de Tenerife, Canary Islands, Spain (EU).",
            "Contact email: contacto@nicolasramos.es. You can write to us about anything related to this legal notice.",
          ],
        },
        {
          heading: "2. Purpose",
          paragraphs: [
            "This site is professional and informational: it presents consulting and implementation services for Odoo, local artificial intelligence and automation, along with a selection of owned and open source projects.",
          ],
        },
        {
          heading: "3. Intellectual property",
          paragraphs: [
            "All content on this site (text, design, code and brand) is owned by Nicolás Ramos or used under the licenses of their respective authors, unless stated otherwise. Open source projects are published under their original licenses.",
            "Third party brands and products mentioned belong to their respective owners. Total or partial reproduction without authorization is prohibited.",
          ],
        },
        {
          heading: "4. Liability",
          paragraphs: [
            "Information is prepared with the utmost diligence, but its accuracy, timeliness or completeness is not guaranteed. The owner is not liable for damages derived from the use of the content or from third party sites linked herein, whose privacy policy is the responsibility of their owners.",
          ],
        },
        {
          heading: "5. Applicable law",
          paragraphs: [
            "This notice is governed by Spanish and European Union law. For any controversy derived from the use of this site, the parties submit to the courts and tribunals of Santa Cruz de Tenerife.",
          ],
        },
      ],
    },
    privacy: {
      eyebrow: "Legal",
      title: "Privacy policy",
      description:
        "Privacy policy for nicolasramos.es: data controller, data processed, purpose, retention and GDPR rights.",
      updated: "Last updated: December 19, 2026",
      sections: [
        {
          heading: "1. Data controller",
          paragraphs: [
            "Nicolás Ramos, Santa Cruz de Tenerife, Canary Islands, Spain (EU). Contact: contacto@nicolasramos.es.",
            "This site is hosted in a data center within the European Union and complies with the General Data Protection Regulation (GDPR 2016/679) and Spain's Organic Law 3/2018 on Data Protection and digital rights guarantees (LOPDGDD).",
          ],
        },
        {
          heading: "2. Data processed",
          paragraphs: [
            "This site has no forms, registration or tracking: no browsing data is collected, there are no cookies and no analytics or measurement scripts are used.",
            "The only personal data that can exist is the data you send yourself when writing an email to contacto@nicolasramos.es (name, email address and message content).",
          ],
        },
        {
          heading: "3. Purpose and legal basis",
          paragraphs: [
            "Responding to inquiries received by email (consent, Art. 6.1.a GDPR). No profiling, automated decision making or transfers for advertising purposes are carried out.",
          ],
        },
        {
          heading: "4. Retention",
          paragraphs: [
            "Contact data is kept for as long as necessary to handle the inquiry and, where applicable, the resulting professional relationship.",
          ],
        },
        {
          heading: "5. Recipients and transfers",
          paragraphs: [
            "Data is not transferred to third parties, except as required by law. No international transfers outside the European Economic Area are made.",
          ],
        },
        {
          heading: "6. Rights",
          paragraphs: [
            "You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to contacto@nicolasramos.es. You can also consult the complaint procedure of the Spanish Data Protection Agency (aepd.es).",
          ],
        },
      ],
    },
    cookies: {
      eyebrow: "Legal",
      title: "Cookie policy",
      description:
        "Cookie policy for nicolasramos.es: this site is static and does not use cookies.",
      updated: "Last updated: December 19, 2026",
      sections: [
        {
          heading: "1. What are cookies?",
          paragraphs: [
            "Cookies are small files that a website may store on your device when you visit it. This site complies with Spain's Law 34/2002 on Information Society Services (LSSI-CE) and the GDPR.",
          ],
        },
        {
          heading: "2. Cookies used by this site",
          paragraphs: [
            "None. It is a static site: it keeps no sessions and uses no technical, preference, analytics or advertising cookies.",
            "It also includes no embedded third party content (videos, maps or social networks) that could install its own cookies.",
          ],
        },
        {
          heading: "3. Browser configuration",
          paragraphs: [
            "You can block or delete cookies from your browser settings (Chrome, Safari, Firefox, Edge). Blocking them does not affect the operation of this site, since it does not depend on cookies.",
          ],
        },
        {
          heading: "4. Contact",
          paragraphs: [
            "For any questions about this policy: contacto@nicolasramos.es.",
          ],
        },
      ],
    },
  },
};