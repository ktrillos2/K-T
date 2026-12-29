import type { MdPost } from "../../markdown";
import { planById } from "@/lib/pricing";

/** Prices in USD taken from pricing.ts. */
const usd = (id: "landing" | "tienda" | "software") => `$${planById(id).usd!.toLocaleString("en-US")} USD`;

const post: MdPost = {
  tldr: [
    "What a website costs in Mexico comes down to the type of site (landing page, online store, business site or custom build) and what it has to connect to: payments, CFDI invoicing, WhatsApp or inventory.",
    `At K&T Code a landing page starts at ${usd("landing")} and an online store at ${usd("tienda")}; a business website is quoted by scope. The pricing page also shows them in Mexican pesos.`,
    "On top of the build, budget for a .mx or .com domain, hosting, payment fees (cards, OXXO, SPEI) and maintenance.",
    "A solid quote says what's included, how many weeks it takes, who owns the code and the domain, and what upkeep costs.",
  ],
  md: `
How much does a website cost in Mexico? Honestly, it depends on what the site has to do. That's why you'll see quotes of 3,000 pesos and of 150,000 pesos for something both sides call "a website." When we looked at searches in Mexico, we found close to 180 variations around **website price in Mexico**: "cuánto cuesta una página web en México," "precio de una página web básica," "precio página web y dominio." They all ask the same thing. Below are our starting prices, the costs that come later, and how to compare quotes without getting burned. It's useful whether you run a business in Mexico or you're a US company launching a Mexican site.

## How much does a website cost in Mexico? {#precios}

A website in Mexico starts at ${usd("landing")} for a landing page and ${usd("tienda")} for an online store with a cart and checkout, at K&T Code's rates. Custom software starts at ${usd("software")}, and a business website is quoted by its sections. Domain, hosting and payment fees are separate.

Table: K&T Code starting prices in US dollars.
| Type of site | Who it's for | From | Typical delivery |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | One service or campaign that needs leads | ${usd("landing")} | 7 to 12 days |
| [Online store](/servicios/tiendas-virtuales) | Selling products with a cart and checkout | ${usd("tienda")} | 25 to 40 days |
| [Business website](/servicios/diseno-web-corporativo) | Companies with several areas, offices or services | Quoted | 15 to 25 days |
| [Custom software](/servicios/software-a-medida) | Your own processes, dashboards and integrations | ${usd("software")} | Depends on scope |

Rates are set in dollars. On [pricing](/precios) you can pick Mexico and see them in pesos at the current exchange rate. We don't publish an "average price in Mexico" because no official source measures it, and the ranges floating around mix projects that have nothing in common. Compare scopes, not loose numbers.

::widget price-calculator

## What drives the price of a website in Mexico? {#que-define}

Scope. A freelance designer can charge very little for a one-section page with a WhatsApp button, and an agency can charge a lot for a site with a store, invoicing and its own admin panel. Both numbers can be fair.

Table: What moves a quote the most.
| Factor | What it changes in practice |
|---|---|
| Type of site | A one-section landing page isn't priced like a store with 300 products |
| Design | An adjusted template or a design built for your brand |
| Integrations | Mercado Pago, Stripe, OXXO, SPEI, CFDI, CRM, inventory |
| Content | Whether you supply copy and photos or they have to be produced |
| Languages | A Spanish and English site doubles the copy and the pages Google indexes |
| Maintenance | Backups, updates and support after launch |

What matters least, even though people expect otherwise, is the number of colors or animations. Integrations weigh the most: hooking up your invoicing or inventory takes more hours than any visual detail.

## What costs come on top of the build? {#costos-extra}

Usually four. Ask about each one before you sign.

- **Domain.** You can use \`.mx\`, \`.com.mx\` or \`.com\`. It renews every year; check the current price with the registrar. Make sure it's registered in your name, not the vendor's.
- **Hosting.** A landing page or a fast Next.js site can run on low-cost plans; a busy store needs more. Ask what the renewal costs after the first year, not just the intro price.
- **Payments.** Plenty of shoppers in Mexico don't pay by card. Offer cash at OXXO and SPEI bank transfers as well as cards, through Mercado Pago, Stripe or another gateway. Each charges its own fee; check the current rate on its site.
- **Invoicing.** If you sell online, customers will ask for a *factura*. Mexico's tax authority (SAT) requires CFDI 4.0, and connecting your store to your invoicing system saves hours every month.

If your site has forms, you also need a privacy notice. Mexico published a new federal law on personal data held by private parties in the official gazette (DOF) on March 20, 2025, so if your notice is old, have your advisor review it.

:::warn The "all-inclusive" deal you don't actually own
We've taken over projects where the domain was in the previous agency's name and the client had no access to the code. Getting it back took weeks. Get it in writing that the domain, hosting and code are yours.
:::

## What we've seen with clients in Mexico {#experiencia}

For [GMX Gaming](/proyectos/gmx-gaming), a video game tournament platform in Mexico, we replaced a slow WordPress install with a custom platform that handles player sign-ups, brackets and an admin panel. Eight pages in about four weeks, and load time went from 4.9 to 0.59 seconds (PageSpeed from 38 to 98). We bring it up because it's the usual story: the client didn't come asking for "a website," they came because the old one went down on tournament days.

[Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria), a real estate company in Jalisco, got its own property management system, auto-generated listing sheets and link previews for WhatsApp. Also eight pages in about four weeks, with PageSpeed going from 41 to 96.

On the first call, Mexican clients mostly ask whether we can bill in pesos and whether the time difference gets in the way. We bill in your currency, and Colombia is just one hour ahead of Mexico City, so meetings land inside your workday. What slows a project down isn't the coding. It's the copy and the photos. If you have them ready on day one, a landing page ships in under two weeks.

:::checklist id="cotizacion-mexico" title="What your website quote in Mexico should spell out"
- Type of site and how many pages or sections it includes
- How many rounds of design changes the price covers
- Who writes the copy and who gets the photos
- Which payments it integrates (cards, OXXO, SPEI) and whether it connects to CFDI invoicing
- Domain and hosting in your name, with renewal costs
- Ownership of the code and access to the admin panel
- Staged delivery dates and payment terms
- Monthly maintenance cost and what it covers
:::

## Template, freelancer, agency or custom? {#opciones}

If you're only testing an idea, a builder like Wix or a simple landing page is enough. If you sell online or rely on Google for leads, you're better off with a fast site built for your business. Between a freelancer and an agency, the real difference is who picks up the phone when something breaks six months later; we compare both in [agency vs. freelancer](/blog/agencia-vs-freelance-desarrollo-web). Torn between a landing page and a store? Start with the landing page if you sell a service, and with the store if you sell products people can buy without talking to you first. To see how prices shift from country to country, check [what a website costs in Peru](/blog/precio-pagina-web-peru) or [in Ecuador](/blog/precio-pagina-web-ecuador).

## Test what you learned {#quiz}

:::quiz
? What usually makes a website more expensive?
- The number of colors
- *Integrations such as payments, invoicing or inventory
- The size of the logo
= Connecting systems takes more hours than visual details.
? If you sell in Mexico, which payment methods should you offer besides cards?
- Checks only
- *Cash at OXXO and SPEI bank transfers
- None, cards are enough
= Many shoppers in Mexico don't pay by card online; OXXO and SPEI cover them.
? What should be in your name when the project ends?
- Nothing, the vendor manages it
- Just the logo
- *The domain, the hosting and the code
= If they aren't yours, switching vendors later can take weeks.
:::

## How K&T Code helps with your website in Mexico {#k-t-code}

We work remotely with companies in Mexico City, Guadalajara, Monterrey and the rest of the country. Written quotes, staged delivery, and everything ends up in your name.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| Leads on WhatsApp for your service | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| To sell with cards, OXXO or SPEI | [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| A company site with several areas or offices | [Business website design](/servicios/diseno-web-corporativo) | Quoted |
| Ads that bring people to your site | [Ads management](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / month |

See every price on [pricing](/precios) (pick Mexico for pesos or keep dollars), read [what a small business website costs in the US](/blog/pagina-web-pequeno-negocio-estados-unidos) if you also run a US site and our [web development in the US](/desarrollo-web-estados-unidos) page if you work on both sides of the border.

::cta Get a quote for my website in Mexico | Hi K&T Code, I read your guide on website prices in Mexico and I'd like a quote for my project. | landing-pages

## Bottom line {#conclusion}

A website in Mexico costs whatever it takes to do the job your business needs. Decide first whether you need leads, sales or connected processes. Then add domain, hosting, payments, invoicing and maintenance, and insist that everything is in your name. If you want a real number for your case, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does a website cost in Mexico?", a: `At K&T Code a landing page starts at ${usd("landing")}, an online store at ${usd("tienda")} and custom software at ${usd("software")}. Business websites are quoted by scope. Domain, hosting and payment fees are separate.` },
    { q: "What does a website cost besides the design?", a: "A domain (.mx, .com.mx or .com) that renews every year, hosting, payment gateway fees, a CFDI invoicing connection if you sell, and monthly maintenance." },
    { q: "How long does it take to build a website?", a: "At K&T Code a landing page takes 7 to 12 days, a business website 15 to 25 and an online store 25 to 40, as long as copy and photos are ready at the start." },
    { q: "Can you build my website if I'm in Mexico?", a: "Yes. K&T Code works remotely from Colombia, one hour ahead of Mexico City, and quotes in Mexican pesos, US dollars or another currency." },
  ],
  sources: [
    { title: "SAT: Electronic invoicing (CFDI 4.0)", url: "https://www.sat.gob.mx/consultas/43968/emite-facturas-electronicas" },
    { title: "Banco de México: SPEI information", url: "https://www.banxico.org.mx/servicios/spei_-informacion-banco-mex.html" },
    { title: "Mexican Chamber of Deputies: Federal Law on Personal Data Held by Private Parties", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf" },
    { title: "Stripe: OXXO payments", url: "https://docs.stripe.com/payments/oxxo" },
    { title: "Mercado Pago Mexico: fees", url: "https://www.mercadopago.com.mx/costs-section" },
  ],
};

export default post;
