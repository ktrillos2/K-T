import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "A website redesign costs about the same as a new site of the same type: at K&T Code, from {{cop:450000}} for a landing page and from {{cop:2500000}} for a business website.",
    "It's worth it when the site is slow, broken on phones, impossible to edit or out of date with what you sell. If it only looks dated, a tune-up may do.",
    "The biggest risk is losing Google rankings by changing page addresses without redirecting them.",
    "Google recommends keeping redirects for at least a year and says a medium-sized site can take a few weeks to settle.",
  ],
  md: `
"**Website redesign**" gets about 3,600 searches a month in the US according to Keyword Tool, and advertisers bid up to around $26 to show at the top for it. The questions people type next to it are practical: how much does it cost, how long does it take, and does it hurt SEO. Here are straight answers to all three, plus the case where you shouldn't redesign at all.

## How much does a website redesign cost? {#costo}

Expect to pay roughly what a new site of the same size costs, because design and code are redone. At K&T Code that starts at {{cop:450000}} for a landing page, {{cop:1300000}} for an online store and {{cop:2500000}} for a business website. Existing copy, photos and your domain save time, but they don't replace the work.

Table: What moves the price of a redesign.
| Situation | Effect on price |
|---|---|
| Your copy and photos are still good | Lower: they get reused |
| Many pages or blog posts to migrate | Higher: each one is reviewed and redirected |
| A store with orders and customer accounts | Higher: data has to move without losses |
| New logo and branding at the same time | Higher: that's a second project |
| No access to the domain or hosting | Delayed until you recover it |

Be wary of a "redesign" that's a new theme on the same slow WordPress install. The homepage photo changes and the problem stays underneath.

## When should you redesign, and when shouldn't you? {#cuando}

Redesign when the site is costing you customers. Try this: open it on your phone, on mobile data, look for one service and try to contact yourself. If it wears you out, and you know the business, picture everyone else.

- **Redesign** if it's slow and nobody can fix it, it doesn't work on phones, you can't edit it, or your offer has changed.
- **Tune it up** if it's fast and organized but lacks clear copy, a visible button or service pages.
- **Leave it alone for now** if it gets good traffic from Google and you don't know which pages bring it. Measure first.

That last one is where people lose money. Some ugly sites sell well, and you want to know why before you replace them.

## Does a website redesign affect SEO? {#seo}

It can, and usually for one reason: page addresses change and nobody tells Google. If \`/services.html\` becomes \`/services\`, you need a permanent redirect (301 or 308) from old to new. Without it, visitors coming from Google hit an error page.

Google's own guide for site moves boils down to four things:

1. List your current addresses, starting with the important ones in your sitemap and analytics.
2. Redirect each one straight to its equivalent. Avoid chains; Google suggests no more than three hops.
3. Keep redirects as long as possible, generally **at least one year**.
4. Be patient. A medium-sized site can take a few weeks or more to show the new addresses.

The safest option is not changing addresses that already work. A new design doesn't need new URLs. And if your site vanishes from Google right after launch, check for a noindex tag left over from the staging version before you panic.

:::warn Back up first
Save a full copy of the old site, including copy, images and database, before the new one goes live. Someone will always ask for a document that lived on a page nobody remembered.
:::

## How long does a redesign take? {#tiempo}

On our projects, 7 to 12 days for a landing page, 15 to 25 for a business website and 25 to 40 for a store. The clock starts when we have the content.

For [Estrella de David](/proyectos/estrella-de-david), a tour transportation company in Lima, the full redesign took about three weeks: five pages built around quotes, with mobile PageSpeed going from 38 to 98. For [GMX Gaming](/proyectos/gmx-gaming), leaving a slow WordPress behind cut load time from 4.9 to 0.59 seconds. The look changed in both. What people felt day to day was the speed, and fewer steps to reach a quote or a signup.

Redesigns drag on when the copy gets reopened after the design is finished. Decide what each page says first, then how it looks.

:::checklist id="rediseno-web" title="Redesign checklist"
- I know which pages bring visits and leads today
- I have a full list of current page addresses
- Every old address is kept or has a redirect
- I have access to the domain, hosting and analytics
- I saved a full backup of the current site
- New copy is approved before design starts
- Staging is blocked from Google and the live site isn't
- I tested forms, calls and payments on launch day
- I submitted the new sitemap in Search Console
:::

## Test what you learned {#quiz}

:::quiz
? Which redesign mistake costs the most traffic?
- Changing the colors
- *Changing page addresses without redirecting the old ones
- Using fewer photos
= Google and links from other sites still point to the old addresses.
? How long does Google recommend keeping redirects?
- A week
- A month
- *As long as possible, generally at least a year
= That's the advice in its guide to site moves.
? Your site looks dated but brings leads every week. What comes first?
- Delete it and start over
- *Measure which pages bring them before changing anything
- Buy a new theme
= You need to know what works so the new site keeps it.
:::

## How K&T Code helps with your website redesign {#k-t-code}

We review your current site, tell you whether it needs a rebuild or only a tune-up, and handle the redirects and migration. We're a nearshore studio in Colombia working with businesses in the US and Latin America.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| To redo a campaign page | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| To rebuild a slow store | [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| To rebuild your company site | [Business website design](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| To keep or recover rankings | [Technical SEO](/servicios/seo-tecnico) | Based on scope |

Compare on [pricing](/precios) in your currency, see [what 26 real projects cost](/blog/cuanto-cuesta-una-pagina-web-datos-reales), and work out [what a slow page costs you](/blog/costo-oculto-pagina-web-lenta) before you decide.

::cta Have my site reviewed | Hi K&T Code, I read your website redesign guide and I'd like to know if mine is worth rebuilding. My site is: | diseno-web-corporativo

## Bottom line {#conclusion}

Measure, keep what works, and redirect everything that changes. Design is the visible part. Addresses, content and speed decide whether the redesign brings customers or loses them. For a second opinion on your site, [get in touch](/#contacto).
`,
  faq: [
    { q: "How much does a website redesign cost?", a: "About as much as a new site of the same type. At K&T Code it starts at $450,000 COP for a landing page, $1,300,000 COP for an online store and $2,500,000 COP for a business website; the pricing page shows them in US dollars. Migrating many pages or customer data raises the price." },
    { q: "Does a website redesign hurt SEO?", a: "It doesn't have to. Keep your page addresses or redirect each one to its equivalent, and keep the content that already ranks. Some movement for a few weeks is normal." },
    { q: "How long does a website redesign take?", a: "At K&T Code, 7 to 12 days for a landing page, 15 to 25 for a business website and 25 to 40 for an online store, counted from the day we have copy and photos." },
    { q: "Can AI redesign my website?", a: "AI tools can produce a layout or a first draft of the copy quickly. They won't know which of your pages bring customers, set up your redirects or move your orders and accounts, and those are the parts that go wrong." },
  ],
  sources: [
    { title: "Google Search Central: site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { title: "Google Search Central: redirects and Google Search", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
  ],
};

export default post;
