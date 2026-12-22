import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "A hotel website needs a page for each room type with real photos, the total nightly price, a booking engine or text booking, location, clear policies and a second language if you host foreign guests.",
    "A small inn, hostel or glamping site can start with a landing page (from {{cop:450000}}); a hotel with several room types, a restaurant or events, with a full website (from {{cop:2500000}}).",
    "Direct bookings skip the online travel agency commission on that stay, and Google can show your own booking link for free next to the OTAs through Hotel Center.",
    "In the US, the FTC fees rule (in force since May 2025) requires showing the total price with mandatory fees, and the ADA requires describing accessible rooms in your reservation system.",
  ],
  md: `
**Hotel website design** gets roughly 200 searches a month in the US according to Ubersuggest, and the top-of-page bid for that phrase in Google Ads reaches about $25 per click according to Keyword Tool. Agencies want hotel clients badly. Most owners who start looking, though, don't want "a nice website." They want to stop handing a commission to Booking.com or Expedia for every guest who already knew their name. This guide covers what a hotel site needs, the US rules that apply, and what to budget, whether you run a boutique hotel in Texas or an inn in Cusco or Oaxaca.

## What does a hotel website need? {#que-debe-tener}

A hotel website needs a page for each room type, the total nightly price, direct booking, a map and clear policies. At minimum, guests should see the room, know what they'll pay in total and book from their phone without leaving your site.

- **A page for each room type**, with real photos, square footage, beds, view and what's included. It's what people study before they book.
- **The total nightly price.** If taxes or fees are extra, show them from the first price, not at the last step.
- **Direct booking**: a booking engine with a calendar or, for very small properties, a text or WhatsApp button with a pre-filled message for dates and guests.
- **Location with a map**, how to get there from the airport, and what's nearby.
- **Clear policies**: check-in and check-out times, cancellation, pets, kids.
- **A second language** if you host international travelers, each on its own URL so Google indexes both.
- **Structured data** of type \`Hotel\` with address, front desk hours and amenities.

Don't hide the price behind "check availability." Travelers compare in three tabs at once and close the one that won't tell them what it costs.

## Direct bookings or OTAs only? {#directas-vs-ota}

Both. Online travel agencies bring guests who've never heard of you, and that's worth something. But they charge a commission on every booking, set by your contract with each one, and they keep the guest's email. Your website is where returning guests, and anyone who searched for you by name, can book directly.

Google helps here. If you connect your property to Google Hotel Center through your booking engine, your site can show up in **free booking links**, right next to the OTAs, in Search and Maps. Google says it doesn't charge for those clicks or for placement.

Table: What kind of site fits your property.
| If you run… | Go with | From |
|---|---|---|
| An inn, hostel or glamping site with a few rooms | [Landing page](/servicios/landing-pages) with a booking engine or text booking | {{cop:450000}} |
| A hotel with several room types, a restaurant or event space | [Business website design](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| A group with its own rate rules, multiple properties or packages | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |

Our take: if you have fewer than 40 rooms, don't commission a booking engine from scratch. Subscribe to one that already connects to a channel manager, so availability updates itself across Booking.com, Expedia and your site, and build a fast, convincing website around it. Custom development makes sense when your rates, packages or properties don't fit what's on the market.

## Which rules apply in the US? {#paises}

Two specific ones.

**The FTC fees rule.** The Rule on Unfair or Deceptive Fees took effect on May 12, 2025, and covers hotels, motels, inns and vacation rentals. If you advertise a price, the total price, including mandatory fees like resort or amenity fees, has to be the most prominent one. You can itemize fees, but the total comes first. The rule doesn't cap fees; it just stops you from springing them at checkout.

**ADA reservations.** The ADA regulation for places of lodging (28 CFR 36.302(e)) says guests with disabilities must be able to reserve accessible rooms the same way and during the same hours as anyone else, and that your reservation system has to describe accessible features in enough detail for a guest to judge whether a room works for them. "ADA room available" isn't enough. Describe the bathroom, the shower, the bed height and the route from the entrance.

Running a property in Latin America instead? In Mexico, several states charge a lodging tax, so say whether your rate includes it, and a privacy notice is required under the data protection law in force since March 2025. In Peru, local guests pay with Yape or Plin as often as by card, and English is a must on tourist routes like Cusco or Arequipa.

:::warn Stock photos
Nothing kills trust faster than photos that aren't of your hotel. Guests compare them with Google reviews and notice. If you don't have good photos, pay a photographer before you pay a design agency.
:::

## What we see in travel projects {#experiencia}

For [Estrella de David](/proyectos/estrella-de-david), a tour transportation company in Lima, we rebuilt the site around quotes: the customer picks a service and reaches a sales rep with everything already filled in. Five pages in about three weeks, with mobile PageSpeed going from 38 to 98. Hotels have the same problem. The guest is on a phone, often on mobile data, and a slow site loses the booking before the first photo loads.

The question we hear most from travel businesses on the first call is whether the site "connects to Booking." Short answer: the booking engine or channel manager does that, not the design, so we pick it together before we start. And the thing that delays these projects most is, again, photos and copy for each room type. Have one folder per room type ready before our first meeting.

:::checklist id="web-hotel" title="Check your hotel website"
- Each room type has its own page with real photos and what's included
- The first price guests see is the total, with mandatory taxes and fees
- Guests can book or check availability from a phone in under a minute
- The site has a second language on its own URL
- Cancellation, check-in and check-out policies are one click away
- The property is connected to Google Hotel Center (free booking links)
- Your Google Business Profile has real photos, hours and reviews
- Accessible rooms are described in detail (required in the US)
:::

## Test what you learned {#quiz}

:::quiz
? What does a hotel gain from direct bookings on its own site?
- Nothing, they always cost more
- *It skips the OTA commission on that stay and keeps the guest's contact
- It stops showing up on Google
= OTAs charge for every booking they bring; a direct booking doesn't pay that commission.
? What are Google's free booking links?
- Pay-per-click ads
- *Links to the hotel's own site that Google shows next to the OTAs, at no cost per click
- A Google Maps discount
= You turn them on by connecting the property to Google Hotel Center, usually through your booking engine.
? What does the FTC fees rule, in force since May 2025, require from hotels?
- Lower prices
- *Showing the total price with mandatory fees, prominently
- Cash-only payments
= It doesn't cap fees, but it makes you include them in the price you advertise.
:::

## How K&T Code helps with your hotel website {#k-t-code}

We're a nearshore studio in Colombia working with hotels, inns and travel businesses in the US, Mexico, Peru and the rest of Latin America, in your time zone or close to it. We build your site around the booking engine you choose, in English and Spanish, with local SEO, and the domain and code stay in your name.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| A page for your inn or glamping site with booking and a map | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| A hotel website with rooms, dining and events | [Business website design](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Booking with custom rules, packages or multiple properties | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| Ads that fill slow dates by sending guests to your site | [Ads management](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / month |

See all prices on [pricing](/precios) (pick your country and currency: USD, MXN, PEN and more), read [what a small business website costs in the US](/blog/pagina-web-pequeno-negocio-estados-unidos), and see our [tour transportation project in Lima](/proyectos/estrella-de-david). We also have pages for [the United States](/desarrollo-web-estados-unidos) and [Peru](/desarrollo-web-peru).

::cta Get a quote for my hotel website | Hi K&T Code, I read your hotel website guide and I'd like a quote for my property's site. | diseno-web-corporativo

## Bottom line {#conclusion}

A hotel website won't beat Booking.com on reach. It wins on trust and on the final price. Show every room with real photos, state the total from the start, let guests book in a minute from their phone, and connect to Google so your link sits next to the OTAs. If you'd like us to build it with you, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does a hotel website cost?", a: "It depends on the size of the property and how it takes bookings. At K&T Code a landing page for an inn or glamping site starts at $450,000 COP and a full hotel website at $2,500,000 COP; the pricing page shows them in US dollars, Mexican pesos, Peruvian soles or other currencies." },
    { q: "What should a hotel website include?", a: "A page per room type with real photos, the total nightly price, direct booking through a booking engine or text, location and directions, cancellation policies, a second language for international guests and Hotel structured data." },
    { q: "Can my hotel website sync with Booking.com and Expedia?", a: "Yes, through a booking engine with a channel manager that updates availability on your site and on the OTAs at the same time. That tool handles the connection, not the site design." },
    { q: "Do hotel websites have to show resort fees in the price?", a: "In the US, yes. Since May 12, 2025, the FTC Rule on Unfair or Deceptive Fees requires hotels and short-term rentals that advertise a price to show the total price, including mandatory fees, as the most prominent price." },
  ],
  sources: [
    { title: "Google Hotel Center: about free booking links", url: "https://support.google.com/hotelprices/answer/10472393" },
    { title: "FTC: Rule on Unfair or Deceptive Fees, frequently asked questions", url: "https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions" },
    { title: "28 CFR 36.302: reservations made by places of lodging (ADA)", url: "https://www.law.cornell.edu/cfr/text/28/36.302" },
    { title: "ADA.gov: guidance on web accessibility", url: "https://www.ada.gov/resources/web-guidance/" },
    { title: "Schema.org: Hotel", url: "https://schema.org/Hotel" },
  ],
};

export default post;
