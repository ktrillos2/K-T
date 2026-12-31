import type { MdPost } from "../../markdown";
import { planById } from "@/lib/pricing";

const post: MdPost = {
  tldr: [
    "An online store in Mexico has three costs: building it (once), keeping it running (domain, hosting or a monthly plan) and a fee on every sale.",
    "At K&T Code a custom store starts at {{cop:1300000}} and takes 25 to 40 days once we have your products, photos and copy.",
    "On Shopify, using an outside payment provider adds 2% (Basic), 1% (Grow) or 0.6% (Advanced) to each sale.",
    "Mexican law requires your address, phone number and full costs to be visible before the customer pays.",
  ],
  md: `
**What does an online store cost in Mexico?** If you're a US brand testing the market or a business owner already there, you'll get quotes that differ by a factor of twenty for something everyone calls "an online store." People searching in Mexico ask it two ways: what it costs to *make* one and what it costs to *have* one. Those are separate budgets, and most surprises come from the second.

## How much does it cost to build an online store in Mexico? {#cuanto-cuesta}

A custom online store from K&T Code starts at {{cop:1300000}}, paid once, and is delivered in 25 to 40 days after we receive products, photos and copy. That covers design, catalog, cart, payment gateway and an order dashboard. Domain, hosting and payment fees are separate and go straight to each provider.

Table: What you pay to build and to run an online store.
| Item | When you pay | What raises it |
|---|---|---|
| Build or setup | Once | Integrations, product variants, custom design |
| Domain (.mx, .com.mx or .com) | Yearly | Extension and registrar |
| Hosting or platform plan | Monthly | Traffic, installed apps, staff accounts |
| Payment gateway fee | Per sale | Payment method and installments |
| Extra platform fee | Per sale | Using a gateway that isn't the platform's own |
| Photos and descriptions | At launch and with each new product | Catalog size |

## Shopify, WooCommerce or custom: which is cheaper? {#opciones}

It depends on volume. To test an idea this month, a hosted platform wins. Once you're selling every week, the plan, the apps and the per-sale fees start to outweigh a one-time build.

Run your own numbers. Shopify lists a fee for third-party payment providers: 2% on Basic, 1% on Grow, 0.6% on Advanced. On a 1,000-peso sale on Basic that's 20 pesos on top of what the gateway already takes. Ten sales a month, you won't notice. Five hundred, and it's 10,000 pesos a month.

Table: When each route makes sense.
| Option | Good fit if… | Watch for… |
|---|---|---|
| Hosted platform (Shopify, Tiendanube) | You want to launch in days and test | Paid apps and outside-gateway fees |
| WooCommerce | You want to own everything and have someone to maintain it | Updates, security, speed |
| Custom store | You already sell, or your catalog doesn't fit a template | Higher upfront cost |
| Marketplace only (Mercado Libre, Amazon) | You need traffic right away | Commissions, and customers who aren't yours |

Our honest advice: if you haven't sold anything online yet, don't hire us for a store. Start on a platform or over WhatsApp, learn what sells, and come back when the volume justifies it.

## Which payment methods do Mexican shoppers expect? {#pagos}

Cards, SPEI bank transfers and cash at OXXO. If you're coming from the US, OXXO is the one that surprises people: the shopper gets a reference, walks to a convenience store and pays in cash. Gateways such as Mercado Pago and Stripe bundle several of these. Check their current rates, since they vary by method.

Cash payments don't confirm instantly. Your store has to hold the item, notify you when the money arrives and release the stock if it never does. Ask how that's handled before you sign a quote.

## What does Mexican law require from an online store? {#ley}

Article 76 bis of the Federal Consumer Protection Law covers sales made electronically. Among other things, it asks you to:

- Give a **physical address and phone numbers** before the purchase.
- Show terms, costs, extra charges and payment options.
- Keep customer data confidential and explain how you protect it.
- Since December 2025, clearly disclose **recurring charges**, with amount, frequency and date, and let customers cancel subscriptions right away.

You'll also need a privacy notice, and customers can ask for a CFDI 4.0 tax invoice. A local accountant should confirm how you'll issue them.

:::warn Hidden shipping
If shipping only appears at the last step, plenty of carts stop there. Put it on the product page or add a postal code calculator.
:::

## What we've learned building stores {#experiencia}

For [Telas Real](/proyectos/telas-real) we replaced a slow WordPress site with a wholesale catalog of more than 850 fabrics: 12 pages plus the catalog in about four weeks, with mobile PageSpeed going from 32 to 97. [KAILAB](/proyectos/kailab) sells in Spanish and English, with lab certificates by batch on each product. Both are stores, and they share almost no features. That's why we don't trust a fixed quote that comes with no questions.

Code is rarely what delays a store. Missing photos, prices and descriptions are. You can open with fifty well-prepared products. You can't with five hundred half-finished ones.

:::checklist id="tienda-mexico" title="Before you pay for your online store"
- I know what I'll pay once, monthly and per sale
- The quote names the payment gateway and its fee
- It takes cards, SPEI and OXXO cash
- Shipping cost shows before the last step
- My address, phone and policies will be published
- The domain and the code are in my name
- I have photos, prices and copy for the first products
- I'll test a full purchase from a phone
:::

## Test what you learned {#quiz}

:::quiz
? You sell 1,000 pesos on Shopify Basic using an outside gateway. What extra does Shopify charge on that sale?
- Nothing
- *20 pesos
- 200 pesos
= The third-party provider fee on Basic is 2%, separate from the gateway's own fee.
? What must your store show before the customer pays in Mexico?
- Only the product price
- *Address, phone, costs and extra charges
- Your tax certificate
= Article 76 bis of the Federal Consumer Protection Law asks for it.
? You haven't sold anything online yet. What's the sensible move?
- A full custom store
- *Test first on a platform or over WhatsApp
- Wait until you have 500 products
= A custom build pays off once you know what sells and how much.
:::

## How K&T Code helps with your online store {#k-t-code}

We're a studio in Colombia building stores remotely for businesses in Mexico and for US brands selling there, in Spanish and English. We take no cut of your sales, and the domain and code stay in your name.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| To test one product with a single page | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| To sell with a cart, payments and order dashboard | [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| To connect inventory, branches or invoicing | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| To bring buyers in with ads | [Ads management](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / month |

Pick your country on [pricing](/precios) to see everything in your currency. If you don't need a cart, read [what a website costs in Mexico](/blog/precio-pagina-web-mexico), or see our [custom online stores](/servicios/tiendas-virtuales).

::cta Get a quote for my online store | Hi K&T Code, I read your guide on online store costs in Mexico and I'd like a quote for mine. | tiendas-virtuales

## Bottom line {#conclusion}

Always ask for three numbers: what you pay once, what you pay monthly and what you pay per sale. With those you can compare any proposal, ours included. Want us to run them with your catalog? [Get in touch](/#contacto).
`,
  faq: [
    { q: "How much does it cost to build an online store in Mexico?", a: `At K&T Code a custom online store starts at $${planById("tienda").usd} USD as a one-time payment; the pricing page also shows it in Mexican pesos. Domain, hosting and the payment gateway's fee on each sale are separate.` },
    { q: "What does an online store cost per month?", a: "On a hosted platform you pay the plan, apps and sometimes a per-sale fee. With your own store you pay hosting and, if you want it, maintenance. The payment gateway's fee applies either way." },
    { q: "Does Shopify charge a commission per sale?", a: "If you use a third-party payment provider, Shopify lists a fee of 2% on Basic, 1% on Grow and 0.6% on Advanced, on top of the provider's own fee. Check its pricing page for current terms." },
    { q: "Which payment methods should a Mexican online store accept?", a: "Cards, SPEI bank transfers and cash payments at OXXO. Gateways such as Mercado Pago and Stripe offer several of these in one integration." },
  ],
  sources: [
    { title: "Shopify: pricing and third-party transaction fees", url: "https://www.shopify.com/pricing" },
    { title: "Mexico's Federal Consumer Protection Law, article 76 bis (Spanish)", url: "https://mley.mx/LFPC/articulo/76-bis/" },
    { title: "Official Gazette, December 12, 2025: amendment to article 76 bis (Spanish)", url: "https://gaceta.diputados.gob.mx/PDF/66/2025/sep/DOF12DIC2025-Art76BisLeyFedProtConsumidor.pdf" },
    { title: "SAT: electronic invoicing, Annex 20 (Spanish)", url: "http://omawww.sat.gob.mx/tramitesyservicios/Paginas/anexo_20.htm" },
  ],
};

export default post;
