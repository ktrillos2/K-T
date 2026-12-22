import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "A real estate website works when every property has its own page Google can index, with photos, price, location and a WhatsApp or text button that already names the listing.",
    "A solo agent can start with a landing page (from {{cop:450000}}); a brokerage with its own inventory needs a site with property search and a listings manager (from {{cop:2500000}}).",
    "Listing portals help you sell, but the leads they send are not really yours. Your own site is where you build a brand and a client list.",
    "If you collect lead data you need a privacy notice, and real estate ads have their own rules in each market (Profeco in Mexico, fair housing rules in the US).",
  ],
  md: `
A **real estate website** has one job: when someone is looking for a home, they should find your listings and contact you, not another agent. Searches in Mexico make this clear. People type "página web para inmobiliaria" (real estate website), "página web para bienes raíces", and also "página web barata para inmobiliaria" (cheap real estate website) and "cómo hacer una página web para una inmobiliaria" (how to build one). This guide covers what the site needs, what to budget and what we learned building real estate sites.

## What does a real estate website need? {#que-debe-tener}

A real estate website needs a filtered search that works on a phone, one page per property, a WhatsApp or text button and a listings manager. The search and the property pages matter most: everything else helps, but without those two the site won't sell.

- **Search with filters** for sale or rent, property type, neighborhood or city, and price range.
- **A page for each property** with its own URL, large photos, lot and building size, bedrooms, bathrooms, parking and an approximate map.
- **A WhatsApp or text button** that opens the chat with the property name or code already typed in.
- **Agent profiles** with real photos and contact details.
- **A privacy notice** linked from every form.
- **A listings manager** so your team can add, edit and mark properties as sold without calling a developer.

The first thing real estate clients ask us is whether they can upload listings themselves. The answer has to be yes. A brokerage's inventory changes every week, and a site that depends on someone else for updates is out of date within a month.

## Why isn't posting on portals enough? {#portales}

Keep using portals, but they don't replace your website. On Zillow, Inmuebles24 or Lamudi your listing sits next to the competition, you pay per listing or per package, and buyers compare ten options on the same screen. On your own site they only see your inventory.

There is a less obvious reason too. When someone searches your name after seeing an ad, what shows up on Google decides whether they trust you. Your own site with good property pages, reviews on your Google Business Profile and real agent photos builds that trust.

Table: Listing portals vs. your own website.
| Aspect | Listing portal | Your own site |
|---|---|---|
| Visibility at launch | High from day one | Grows with SEO and ads |
| Competitors on the same screen | Yes, other agents | No, only your listings |
| Cost | Per listing or package | Upfront build plus hosting |
| Lead data | Comes through the portal | Yours from the first message |
| Brand | The portal's | Yours |

## Landing page or a site with property search? {#landing-o-portal}

It depends on your inventory. If you are a solo agent with a handful of listings, a landing page with featured properties and WhatsApp is enough to start. If you have a team and more than 20 or 30 active listings, you need search, filters and a manager, because nobody will scroll a long page to find a two-bedroom apartment in their neighborhood.

Table: Which type of site fits your business.
| If you are… | Best fit | From |
|---|---|---|
| A solo agent, or a single new development | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| A brokerage with a team and weekly inventory changes | [Custom web development](/servicios/desarrollo-web-a-medida) | {{cop:2500000}} |
| A multi-office network with CRM, commissions or an owner portal | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |

For a new development (a tower or a subdivision), a dedicated landing page usually works better than burying it inside the main site. You can point Meta and Google ads at it and see how many leads each campaign brings. New to the idea? See [what a landing page is and what it includes](/servicios/landing-pages).

## What we learned building real estate sites {#experiencia}

We built the sites for [Casa Medina](/proyectos/casa-medina) in Villavicencio and [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria) in Jalisco, Mexico. One in Colombia and one in Mexico, and the problems were the same, as they would be in Miami or Houston.

What slows a real estate project down is rarely the code. It's the inventory. Photos arrive through phone chats, unsorted and compressed, and listings are missing square footage or an updated price. Put all your properties in one spreadsheet before kickoff. With that in hand, each of those two projects launched in about 4 weeks.

At Brambila's, each property page generates a link preview with photo and price when it's shared on WhatsApp. It sounds minor, but that is how listings move across Latin America and in many Hispanic communities in the US: an agent forwards the link to a group or a client, and the image is the first thing they see. We also cut the page weight, and its PageSpeed performance score went from 41 to 96.

:::tip Property pages Google can actually index
Many real estate sites load listings through a search widget Google can't read. Each property needs its own URL, a title with type, neighborhood and city ("3-bedroom house for sale in Zapopan") and a spot in the sitemap.
:::

## What rules apply? {#reglas-mexico}

Two legal topics touch any real estate website. The first is personal data. In Mexico, the federal personal data protection law requires a privacy notice before you process the data leads leave in a form or on WhatsApp. In the US, state privacy laws vary, so link a clear privacy policy from every form and ask only for what you need.

The second is advertising. In Mexico, Profeco oversees the information given when selling or renting homes, and there is an official standard on commercial information and advertising for residential property. In the US, the Fair Housing Act bars ads that show a preference based on race, religion, sex, disability or family status, among others. In practice: clear prices, what's included and what isn't, and no photos that don't match the property.

:::checklist id="web-inmobiliaria" title="Check your real estate website"
- Every property has its own URL with a clear title
- Search filters by sale or rent, type, area and price
- The WhatsApp or text button includes the property code
- Sold properties are marked or hidden within a day
- My team uploads listings without asking anyone for help
- Every form links to the privacy notice
- The site loads fast on a phone
- My Google Business Profile has hours, photos and reviews
:::

## Test what you learned {#quiz}

:::quiz
? What helps your listings show up on Google the most?
- One long page with every property
- *One page per property with its own URL and a descriptive title
- Posting only on listing portals
= Google indexes pages, not filters. One URL per property with type, neighborhood and city in the title lets each listing rank.
? When is a landing page enough?
- *When you are a solo agent with few listings or a single development
- When you have more than 50 active listings
- When your team needs a CRM
= With a small inventory, a landing page with WhatsApp works. A large inventory needs search and a listings manager.
? What should a lead form include?
- Lots of fields to qualify the lead
- *A few fields and a link to the privacy notice
- Nothing, since the lead fills it in voluntarily
= Privacy laws require telling people how you use their data, and a short form converts better.
:::

## How K&T Code helps with your real estate website {#k-t-code}

We work remotely with brokerages in Mexico, the US and across Latin America. We build the site with search and indexable property pages, hand you a manager to upload listings, and the domain and code stay in your name.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| A landing page for a development or your featured listings | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| A site with search, property pages and a listings manager | [Custom web development](/servicios/desarrollo-web-a-medida) | {{cop:2500000}} |
| CRM, commissions or an owner portal | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| Meta and Google ads for each development | [Ads management](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / month |

See everything on [pricing](/precios) (pick your country and currency: USD, MXN and more), our guide on [small business website costs in the US](/blog/pagina-web-pequeno-negocio-estados-unidos), our [custom web development](/servicios/desarrollo-web-a-medida) page or [web development in the United States](/desarrollo-web-estados-unidos).

## Wrapping up {#conclusion}

A real estate website doesn't compete with portals. It works alongside them. What makes it sell is one indexable page per property, search that's easy on a phone, WhatsApp one tap away and a manager your team uses on its own. If you have few listings, start with a landing page; if your inventory changes every week, go straight to a full site. If you want us to build it with you, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does a real estate website cost?", a: "It depends on inventory size and features. At K&T Code a landing page for an agent or a development starts at $450,000 COP and a site with property search and a listings manager at $2,500,000 COP; the pricing page shows them in US dollars, Mexican pesos or other currencies." },
    { q: "What should a real estate website include?", a: "Search with filters for sale or rent, type, area and price, a page with its own URL for every property, a WhatsApp or text button with the property code, agent profiles, a privacy notice and a manager to upload listings." },
    { q: "Is my own website better than posting on Zillow or other portals?", a: "Use both. Portals give fast visibility but you compete with other agents there; your own site builds your brand and the leads are yours from the first message." },
    { q: "Is a free website builder good enough for a real estate agent?", a: "It works to test the waters, but free builders limit search, indexable property pages and your own domain. With inventory that changes every week, a site with a listings manager is the better choice." },
  ],
  sources: [
    { title: "Cámara de Diputados (Mexico): Federal Law on Protection of Personal Data Held by Private Parties", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf" },
    { title: "Profeco: Mexico's Federal Consumer Protection Agency", url: "https://www.gob.mx/profeco" },
    { title: "HUD: Fair Housing Act", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_overview" },
    { title: "Schema.org: RealEstateListing", url: "https://schema.org/RealEstateListing" },
    { title: "Google Search Central: local business structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/local-business" },
  ],
};

export default post;
