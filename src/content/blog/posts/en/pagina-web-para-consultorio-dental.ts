import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "A dental practice website needs a page for each treatment, real bios for every dentist, online or text booking, location with a map, the insurance plans you accept and a privacy notice.",
    "A practice with one or two dentists can start with a landing page (from {{cop:450000}}); a multi-specialty or multi-location practice, with a full website (from {{cop:2500000}}).",
    "In the US, HIPAA covers any patient health data your forms collect, and the ADA applies to websites of businesses open to the public. In Mexico, health ads must show the dentist's degree and license number.",
    "Most new patients from Google come through a well-kept Google Business Profile plus pages that answer real questions, like what a cleaning costs or how long braces take.",
  ],
  md: `
**Dental website design** gets around 480 searches a month in the US according to Keyword Tool, and the top-of-page bid for that phrase in Google Ads runs from about $12 to $56 per click. Agencies fight hard for dental clients, so it pays to know what to ask for before you hire one. This guide covers what your site needs, which rules apply and what to budget, whether your practice is in Texas or in Monterrey.

## What does a dental practice website need? {#que-debe-tener}

A dental practice website needs a page for each treatment, a bio for each dentist, booking, location with hours, accepted insurance and a privacy notice. Patients should understand what you do, trust who will treat them and be able to book in under a minute from their phone.

- **A page for each treatment**: cleanings, fillings, root canals, braces or aligners, implants, whitening. Explain in plain words what it is, how many visits it takes and whether it hurts.
- **A bio for each dentist** with a real photo, school, license and specialty.
- **Booking** through an online calendar, text or WhatsApp with a pre-filled message.
- **Location, hours, parking and a map** for each office.
- **Insurance and payment plans you accept.** It's one of the first things US patients look for.
- **A privacy notice** linked from every form.
- **Structured data** of type \`Dentist\` so Google understands who you are and where you practice.

We'd skip a fixed price list if cases vary a lot. Do give a range or a "from" price for the first exam and a cleaning, though. It's the most common question and it filters out people who are only browsing.

## Landing page or a full website for your practice? {#landing-o-corporativo}

It depends on how many treatments you want to rank for. A general dentist with one office does fine with a clear landing page and a strong Google Business Profile. A practice with an orthodontist, an endodontist and an oral surgeon needs a page per specialty, because "braces in Houston" and "dental implants in Houston" are different searches.

Table: Which type of site fits your practice.
| If you are… | Best fit | From |
|---|---|---|
| A general dentist with one office | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| A practice with several specialties, locations or a blog | [Corporate website](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| A group with patient records, a patient portal or payments | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |

If scheduling is your bottleneck, read how a [WhatsApp appointment booking chatbot](/blog/chatbot-para-agendar-citas-whatsapp) works. It confirms, reminds and reschedules without your front desk answering every message.

## Which rules apply in the US and Mexico? {#reglas}

In the US there are two big ones. The first is HIPAA. If your form asks about symptoms, treatments or insurance details, that information has to be sent and stored through vendors that sign a business associate agreement (BAA). HHS also published guidance on tracking pixels on health websites; part of it was challenged in court in 2024, so check with your compliance advisor before you put the Meta pixel on booking pages. The second is accessibility. The Department of Justice says the ADA applies to the websites of businesses open to the public, and WCAG is the technical reference to follow.

In Mexico, article 83 of the General Health Law requires health professionals to show the institution that issued their degree and their professional license number (cédula), and to include the same details in their advertising. Your website counts as advertising, so put it in each dentist's bio and in the footer. Cofepris oversees health advertising, and the personal data law requires a privacy notice.

:::warn Careful with before-and-after photos
Before-and-after photos sell, but only post them with the patient's written consent and without promising results. If you use them in ads, check the platform's health ad policies too.
:::

## What we see in healthcare projects {#experiencia}

We built the site for [Psicowork](/proyectos/psicowork), a psychology practice in Medellín, Colombia. It isn't dentistry, but the challenge was the same: patients should feel safe reaching out, and each message should land with the right person. Every service opens WhatsApp with a message tied to that specialty, so the team knows what the patient needs from the first line. The site launched in about 4 weeks and its PageSpeed score went from 54 to 99.

The questions healthcare clients ask us most on the first call are whether they can show prices and whether the form is secure. What slows these projects down most is photos. Many practices have no real photos of the team or the office, and a dental site full of stock images feels off to patients. Book a morning for photos before design starts.

:::checklist id="web-dental" title="Check your dental practice website"
- Every treatment has its own page in plain language
- Each dentist's bio shows a license and a real photo
- Patients can book from a phone in under a minute
- The site lists the insurance plans I accept
- The form links to the privacy notice and doesn't ask for more health data than needed
- I have written consent for before-and-after photos
- My Google Business Profile has hours, photos and real reviews
- The site loads fast and works with a screen reader
:::

## Test what you learned {#quiz}

:::quiz
? What structure helps most when you offer several treatments?
- One page listing every service
- *A page for each treatment or specialty
- Just an Instagram account
= "Braces" and "implants" are different searches. One page per treatment lets each one rank.
? What should a US booking form that collects health details run on?
- Anything, as long as the site has HTTPS
- *Vendors that sign a HIPAA business associate agreement
- A note in the footer is enough
= HIPAA requires that patient health information be handled by vendors that sign a business associate agreement (BAA).
? What does Mexico's General Health Law require in a dentist's advertising?
- Only a phone number
- *The institution that issued the degree and the professional license number
- A full price list
= Article 83 requires those details in the professional's documents and advertising.
:::

## How K&T Code helps with your dental practice website {#k-t-code}

We work remotely with dental practices in the US, Mexico and across Latin America. We design your site with a page per treatment, online or WhatsApp booking and local SEO, and the domain and code stay in your name.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| A page for your practice with booking and a map | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| A practice website with treatments, team and locations | [Corporate website](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| A patient portal, records or a connected booking system | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| Showing up for searches like "dentist near me" | [Technical SEO](/servicios/seo-tecnico) | Based on scope |

See everything on [pricing](/precios) (pick your country and currency: USD, MXN and more), our guide to [small business website costs in the US](/blog/pagina-web-pequeno-negocio-estados-unidos), our [corporate websites](/servicios/diseno-web-corporativo) page or [web development in the United States](/desarrollo-web-estados-unidos).

## Wrapping up {#conclusion}

The best dental practice website isn't the flashiest one. It explains each treatment without jargon, shows the real team with their credentials, lets patients book from a phone and protects their data. Start with a landing page if you practice alone, and grow into a full site when you add specialties or locations. If you want us to build it with you, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does a dental website cost?", a: "It depends on scope. At K&T Code a landing page for a practice starts at $450,000 COP and a full website for a multi-specialty practice at $2,500,000 COP; the pricing page shows them in US dollars, Mexican pesos or other currencies." },
    { q: "What should a dentist's website include?", a: "A page per treatment, real dentist bios with licenses, online or text booking, location and hours, accepted insurance plans, a privacy notice and Dentist structured data." },
    { q: "Should I post treatment prices on my dental website?", a: "You can, but give ranges or from prices for the first exam and a cleaning, and note that the final cost depends on the diagnosis. That filters out casual browsers without promising a price that later changes." },
    { q: "Does my dental website need to be HIPAA compliant?", a: "If your forms or booking system collect patient health information, yes: it must be handled by vendors that sign a business associate agreement (BAA). Review tracking pixels with your compliance advisor as well." },
  ],
  sources: [
    { title: "HHS: Use of online tracking technologies by HIPAA covered entities", url: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html" },
    { title: "ADA.gov: Guidance on web accessibility and the ADA", url: "https://www.ada.gov/resources/web-guidance/" },
    { title: "W3C: WCAG standards and guidelines", url: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
    { title: "Cámara de Diputados (Mexico): General Health Law, article 83", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGS.pdf" },
    { title: "Schema.org: Dentist", url: "https://schema.org/Dentist" },
  ],
};

export default post;
