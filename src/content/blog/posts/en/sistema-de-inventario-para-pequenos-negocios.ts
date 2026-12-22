import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "An inventory management system for a small business should subtract stock with every sale, warn you when something runs low and show who moved what.",
    "Excel is enough while you have few products, one location and one person in charge. It stops being enough once you sell through two channels.",
    "An online store with inventory built in starts at {{cop:1300000}}; a custom system at {{cop:4500000}}.",
    "Before you buy anything, do a physical count and give every product a unique SKU. No system survives bad data.",
  ],
  md: `
People start looking for an **inventory management system for small business** after a bad day. You sold something you didn't have, or you found three boxes of the item you just reordered. This guide helps you decide between staying on a spreadsheet, using the inventory tools in your online store and building your own system.

## What should an inventory management system do? {#que-debe-hacer}

An inventory management system should tell you how much you have, where it is and when to reorder, without anyone having to write it down. For a small business five parts matter: a unique SKU per product, automatic updates with every sale, low stock alerts, a log of movements, and cost and price.

- **A unique SKU for every product and variant.** A blue shirt in medium isn't the same item as a blue shirt in large.
- **Automatic updates** with every sale, whether it's at the counter, online or by text.
- **Low stock alerts**, with a different threshold per product.
- **A log of movements**: received, sold, damaged, returned, and who recorded it.
- **Cost and price**, so you know how much money is sitting on the shelf.

Add the rest (several warehouses, lots, expiration dates, purchase orders) only if you'll use it. A pharmacy needs expiration dates. A clothing store doesn't.

## Excel, your online store or a custom system? {#opciones}

Table: Which option fits your business.
| Option | Good fit if… | Falls short when… |
|---|---|---|
| Excel | You have few products, one location and one person in charge | You sell in several places and people update it when they remember |
| Your online store's inventory | You sell online and want each order to update stock | You have production, several warehouses or your own rules |
| Custom system | Your operation doesn't fit a standard program | You're just starting and still changing how you work |

You'll hear that two people can't use an Excel file at once. That's outdated; current versions allow it if the file is stored in the cloud. The real limit is that Excel doesn't know you made a sale. Somebody has to type it in, and that somebody was busy with a customer.

If you already sell online, check what you have first. WooCommerce, for example, includes stock tracking per product, temporary holds on unpaid orders and email alerts when something runs low. Before you pay for another program, see whether your store already does the job and nobody turned it on.

Is your question bigger than stock, with accounting and purchasing in the mix? Read [Excel vs. ERP vs. custom software](/blog/excel-vs-erp-vs-software-a-medida).

## How do you start managing inventory? {#como-empezar}

Clean up the data first and leave the software for later.

1. **Count everything once.** Close early one day and do it by hand. Don't trust the old list.
2. **Assign SKUs.** Short and logical: type, color, size. One per variant.
3. **Fix the names.** "1/4 screw" and "quarter-inch screw" are the same product, and your system can't tell.
4. **Set a reorder point per product**, based on how fast it sells and how long your supplier takes.
5. **Decide who records** deliveries and damaged items. By name.
6. **Count a little every week**, starting with best sellers, so you can skip the dreaded annual count.

The math for a reorder point is simple. If you sell 4 a day and your supplier takes 5 days, you need 20 to avoid running out, plus a cushion. With a cushion of 10, the alert should go off at 30.

:::warn Inventory isn't accounting
An inventory system tells you what's on the shelf. Sales tax, invoices and your books are separate jobs. If you want one sale to update all of them, say so in your first quote, because each connection adds work.
:::

## What we've built with inventory {#experiencia}

For [Brahneyker](/proyectos/brahneyker), a beauty salon in Colombia, inventory lives next to online booking and electronic invoicing in one system. For [Eccodotaciones](/proyectos/eccodotaciones), which sells safety gear, we built a catalog with online payments and an inventory manager. And for [OCC Partes](/proyectos/occ-partes), an auto parts supplier, the deciding feature was search by part number. If customers can't find the part, it doesn't matter that you have it.

What holds these projects up is the product list. It arrives in three files, with duplicate names and prices from different dates. Cleaning it can take longer than setting up the system, so start there while you collect quotes.

:::checklist id="sistema-inventario" title="Is your business ready for an inventory system?"
- I did a physical count this month
- Every product and variant has a unique SKU
- There are no duplicates under different names
- I know how long each supplier takes to deliver
- My best sellers have a reorder point
- One person is responsible for recording deliveries and damage
- I know which sales channels must update stock
- I checked what inventory features my online store already has
:::

## Test what you learned {#quiz}

:::quiz
? You sell 3 a day, your supplier takes 6 days and you want a cushion of 6. When should the alert go off?
- At 6
- At 18
- *At 24
= 3 × 6 = 18 while the order is on its way, plus 6 as a cushion.
? What's the real limit of Excel for inventory?
- Only one person can open it
- *It doesn't know about a sale unless someone types it in
- It can't add numbers
= Excel supports simultaneous editing in the cloud, but it won't subtract stock on its own.
? What comes before choosing a system?
- Buying a barcode scanner
- *Counting and giving each product a unique SKU
- Hiring someone else
= With messy data, any system gives you wrong answers.
:::

## How K&T Code helps with your inventory {#k-t-code}

We connect inventory to the way you sell: online, at the counter or by message. We work remotely with businesses in the US, Mexico, Colombia and the rest of the region, and if turning on a feature you already have solves it, we'll tell you.

Table: Related services and starting prices in your currency.
| You need | Service | From |
|---|---|---|
| To sell online with accurate stock | [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Inventory, orders and reports built your way | [Custom software](/servicios/software-a-medida) | {{cop:4500000}} |
| To stay on WooCommerce with a faster storefront | [Headless WooCommerce](/servicios/woocommerce-headless) | Based on scope |

See [pricing](/precios) in your currency and our [custom software](/servicios/software-a-medida) page. If you plan to sell in Mexico, read [what an online store costs there](/blog/cuanto-cuesta-una-tienda-en-linea-mexico).

::cta Get a quote for my inventory system | Hi K&T Code, I read your inventory system guide and I'd like to get mine under control. I sell: | software-a-medida

## Bottom line {#conclusion}

Count, assign SKUs and set reorder points this week, even if you stay on Excel. Once you sell through more than one channel, move to a system that updates itself. If you're not sure which one fits, [get in touch](/#contacto) and we'll look at it with you.
`,
  faq: [
    { q: "What is the best inventory management system for a small business?", a: "The one that updates with every sale and that your team will use. With few products and one location, Excel works. If you sell online, start with your store's built-in inventory. With several warehouses, production or your own rules, a custom system fits better." },
    { q: "How much does an inventory management system cost?", a: "At K&T Code an online store with inventory starts at $1,300,000 COP and a custom system at $4,500,000 COP. The pricing page shows them in US dollars and other currencies." },
    { q: "Can I manage inventory in Excel?", a: "Yes. Use one sheet for products (SKU, name, cost, price, reorder point) and another for movements (date, SKU, in or out, quantity, person). Add up the movements to get current stock and highlight anything below its reorder point." },
    { q: "Does WooCommerce have inventory management?", a: "Yes. It tracks stock per product, lets you set a low stock threshold and emails you when an item runs low. You turn it on in the product settings." },
  ],
  sources: [
    { title: "WooCommerce: product and inventory settings", url: "https://woocommerce.com/document/configuring-woocommerce-settings/products/" },
    { title: "WooCommerce: low stock alerts", url: "https://woocommerce.com/document/how-to-get-low-stock-alerts-in-woocommerce/" },
    { title: "Microsoft: co-authoring in Excel", url: "https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring" },
  ],
};

export default post;
