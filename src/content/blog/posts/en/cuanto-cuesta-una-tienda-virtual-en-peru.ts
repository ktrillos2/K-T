import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "An online store in Peru has three costs: the build, the fixed bills (domain plus hosting or a platform plan) and a fee on every sale.",
    "At K&T Code a store with cart, payments and an order dashboard starts at {{cop:1300000}}.",
    "Culqi, a local gateway, lists 3.44% + US$0.20 per online sale on Peruvian cards and 3.44% on Yape, before sales tax (checked December 2026).",
    "Peruvian law requires a virtual complaints book with a link that's always visible, and you have 15 business days to answer each complaint.",
  ],
  md: `
**What does an online store cost in Peru?** With us, from {{cop:1300000}}, plus domain, hosting and whatever your payment gateway takes. If you're a US or Latin American brand entering the market, the build is the easy part to budget. Two other items catch people off guard: Yape, the phone wallet your customers will ask for, and a mandatory complaints book that has no real equivalent in the US.

## How much does it cost to build an online store in Peru? {#cuanto-cuesta}

A custom store from K&T Code starts at {{cop:1300000}}, paid once, and is delivered 25 to 40 days after we receive products, photos and copy. That covers design, catalog, cart, gateway and an order dashboard. Everything else you pay straight to the provider.

Table: What you pay for an online store in Peru.
| Item | When you pay | What raises it |
|---|---|---|
| Build or setup | Once | Variants, integrations, custom design |
| Domain (.pe, .com.pe or .com) | Yearly | Extension and registrar |
| Hosting or platform plan | Monthly or yearly | Traffic, apps, staff accounts |
| Gateway fee | Per sale | Foreign cards, small orders |
| Electronic receipts | Monthly, if you use a provider | Number of receipts and invoices |
| Photos and descriptions | At launch and per product | Catalog size |

You can spend less. Some platforms have free plans, and a WhatsApp catalog costs nothing. If you're still finding out whether the product sells in Peru, start there. Pay for a build once you're losing orders because you reply late or can't take payments online.

## What does it cost to accept Yape and cards? {#yape-tarjetas}

Roughly 3.5% per sale, depending on the gateway. Yape is a mobile wallet people use to pay each other and pay shops from their phones, so leaving it out costs you orders. These are the rates Culqi publishes for online sales, before tax and subject to review for each merchant:

Table: Culqi's published online rates (December 2026).
| Payment method | Fee |
|---|---|
| Peruvian debit or credit card | 3.44% + US$0.20 per sale |
| International card | 3.99% |
| Yape | 3.44% |

Take 300 orders a month at S/ 100 each, all paid with Yape. That's S/ 30,000 in sales and S/ 1,032 in fees, plus tax on the fee. Build it into your price before launch. If your average order is small, ask about the minimum charge per transaction.

Some shops skip the gateway: they publish a Yape number and ask for a screenshot over WhatsApp. It works for a handful of orders. Someone has to match every screenshot to money received, though, and screenshots can be faked. Past ten orders a day, we'd integrate the gateway.

## What is the complaints book, and does your store need one? {#libro-de-reclamaciones}

Yes, it does. The *Libro de Reclamaciones* is a formal channel where any customer can file a complaint with the business. Peruvian regulations ask anyone selling online to have a virtual one, reachable on the same site. Law 32495, published in November 2025, spells it out: every e-commerce platform needs the book and must keep the link permanently visible and easy to find.

For your website, that means:

- A link in the footer of every page, not buried in the terms.
- A form that separates a **reclamo** (about the product or service) from a **queja** (about how the customer was treated).
- A copy for the customer, printable or emailed on request.
- A person who reads it. You have 15 business days to respond, with no extension.

Indecopi, the consumer protection agency, offers a free tool aimed at small businesses. That may be enough for a new shop. Building the form into your own site makes sense when you want each complaint tied to an order number.

:::info The rules are being updated
In July 2026 the government published a draft regulation for comment, adapting the older rules to Law 32495. Check the version in force before you launch.
:::

One more, and it affects design. Legislative Decree 1729, from February 2026, bans interfaces that manipulate shoppers into choices they didn't want. Drop the pre-checked insurance box and the invented "only 2 left" counter.

## Do you need to issue a receipt for every sale? {#boleta}

Almost always. SUNAT, the tax agency, says a sales receipt isn't mandatory under S/ 5 unless the buyer asks for it. Above that you issue a *boleta* or a *factura*, and most formal businesses must do it electronically. Talk to a local accountant about how your company will invoice. If you want the store connected to your billing system, say so in the first meeting, because it changes the quote.

## Shopify, WooCommerce or a custom store? {#opciones}

Shopify to test in a few days; your own store to grow without a platform bill. Shopify lists plans at US$39, US$105 and US$399 a month when billed monthly, and adds 2%, 1% or 0.6% per sale if you use an outside gateway. Add that to the gateway's own fee before you compare.

Table: Which route fits.
| Where you are | What we'd do |
|---|---|
| Not selling online yet | WhatsApp catalog or a hosted platform for a couple of months |
| Selling on social, customers want to pay by card | Online store with a gateway and Yape |
| Wholesale with prices per client | Custom store with quoting |
| One product and a real ad budget | Landing page with a payment button |

We ran the same comparison for [online stores in Mexico](/blog/cuanto-cuesta-una-tienda-en-linea-mexico).

## What we've seen on projects in Peru {#experiencia}

In Lima we built [Auto Saldo](/proyectos/autos-saldo), a vehicle marketplace. It has no cart on purpose, since nobody buys a car in one click. Filters lead to the listing and the listing leads to WhatsApp. It took three weeks, and mobile PageSpeed went from 49 to 97. For [Estrella de David](/proyectos/estrella-de-david), a tour bus company, we replaced the whole site with one that leads to a quote.

That's the first decision in any store: if customers need to ask before they buy, a cart gets in the way. [Eccodotaciones](/proyectos/eccodotaciones), a safety gear supplier in Colombia, was the opposite case and needed a gateway, stock control and technical filters.

As for schedules, the product list is what usually runs late. It arrives without photos, or with prices someone still has to confirm.

:::checklist id="tienda-peru" title="Before you pay for an online store in Peru"
- I know what I'll pay once, monthly and per sale
- The quote names the gateway and says whether it takes Yape
- The virtual complaints book is included, linked from every page
- I've decided who answers complaints and by when
- I know how I'll issue receipts and invoices
- Shipping to Lima and to other regions shows before payment
- The domain and the code are in my name
- I have photos and prices for the first 20 products
:::

## Test what you learned {#quiz}

:::quiz
? You sell S/ 30,000 a month through Yape at 3.44%. What's the fee before tax?
- S/ 344
- *S/ 1,032
- S/ 3,440
= 30,000 × 0.0344 = 1,032. It belongs in your price from day one.
? Where should the complaints book link go?
- Inside the terms and conditions
- Only on Facebook
- *Always visible and easy to find in the store
= Law 32495 asks for a permanent link in a visible, accessible place.
? How long do you have to answer a complaint?
- 30 calendar days
- *15 business days at most
- There's no deadline
= The deadline can't be extended.
:::

## How K&T Code helps you sell in Peru {#k-t-code}

We're a studio in Colombia, on the same clock as Lima all year, and we work in Spanish and English. We take no cut of your sales, and the code is yours.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| To sell one product or take orders on WhatsApp | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Cart, gateway and order dashboard | [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Inventory, warehouse or billing connections | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| Buyers from ads | [Ads management](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / month |

See everything in dollars or soles on [pricing](/precios). If you don't need a cart, read [what a website costs in Peru](/blog/precio-pagina-web-peru), or visit our [web development in Peru](/desarrollo-web-peru) page.

::cta Get a quote for my store | Hi K&T Code, I read your guide on online store costs in Peru and I'd like a quote for mine. | tiendas-virtuales

## Bottom line {#conclusion}

Ask every vendor two questions: how much of each S/ 100 do I keep after fees, and is the complaints book included? The answers tell you who has actually launched a store in Peru. If you'd like us to look at your case, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does it cost to build an online store in Peru?", a: "At K&T Code a store with cart, payment gateway and order dashboard starts at $1,300,000 COP as a one-time payment; the pricing page shows it in dollars or soles. Domain, hosting and gateway fees are separate." },
    { q: "Can an online store in Peru accept Yape?", a: "Yes. Gateways such as Culqi accept it and publish a 3.44% fee before tax. You can also publish your Yape number and confirm payments by hand, which only works with a few orders a day." },
    { q: "Is the complaints book mandatory for online stores in Peru?", a: "Yes. Law 32495 covers every e-commerce platform and asks for a permanently visible, easy-to-find link to the book. Complaints must be answered within 15 business days." },
    { q: "Can a foreign company sell online in Peru?", a: "Consumer rules reach sellers based abroad too: Legislative Decree 1729 asks those without a complaints mechanism to keep at least an email address for questions, complaints, exchanges and returns. For taxes and imports, ask a local adviser." },
  ],
  sources: [
    { title: "El Peruano: Law 32495 on complaints books (Spanish)", url: "https://busquedas.elperuano.pe/api/visor_html/2457203-1" },
    { title: "Complaints book regulation, D.S. 011-2011-PCM (Spanish)", url: "https://www.inei.gob.pe/media/libro_reclamaciones/DS011_2011_PCM.pdf" },
    { title: "El Peruano: Indecopi's free tool and the 15-day deadline (Spanish)", url: "https://elperuano.pe/noticia/284176-mas-orden-mas-clientes-activa-tu-libro-de-reclamaciones-sin-pagar-un-sol" },
    { title: "El Peruano: draft regulation, R.M. 244-2026-PCM (Spanish)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2536260-1" },
    { title: "El Peruano: Legislative Decree 1729 and online shopping (Spanish)", url: "https://www.elperuano.pe/noticia/289065-compras-online-conoce-tus-nuevos-derechos-y-como-reclamar-sin-complicaciones" },
    { title: "Culqi: pricing (Spanish)", url: "https://culqi.com/precios/" },
    { title: "SUNAT: which receipts to issue (Spanish)", url: "https://orientacion.sunat.gob.pe/node/1624" },
    { title: "Shopify: plans and third-party transaction fees", url: "https://www.shopify.com/pricing" },
  ],
};

export default post;
