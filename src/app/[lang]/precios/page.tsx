import type { Metadata } from "next";
import { getDict } from "@/i18n";
import { langOf, type LangParams } from "@/i18n/server";
import { localize } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { breadcrumbs, faqPage, graph } from "@/lib/schema";
import { PLANS, offerPrice } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import { reviewQuote } from "@/lib/reviewQuote";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReviewQuote } from "@/components/ui/ReviewQuote";
import { PricingHero } from "@/components/pricing/PricingHero";
import { Plans } from "@/components/pricing/Plans";
import { AdsBanner } from "@/components/ads/AdsBanner";
import { QuoteBuilder } from "@/components/pricing/QuoteBuilder";
import { CompareTable } from "@/components/pricing/CompareTable";
import { Faq } from "@/components/pricing/Faq";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { parseMarkdown } from "@/content/blog/markdown";
import { PRICING_GUIDE_ES } from "@/content/pricingGuide";
import article from "@/components/blog/Article.module.css";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const t = getDict(lang);
  return pageMeta({ lang, path: "/precios", title: t.meta.pricing.title, description: t.meta.pricing.description });
}

export default async function PricingPage({ params }: LangParams) {
  const lang = await langOf(params);
  const t = getDict(lang);
  const url = `${SITE.url}${localize("/precios", lang)}`;
  return (
    <>
      <PricingHero />
      <Plans />
      <div className="wrap" style={{ paddingBottom: "clamp(40px, 5vw, 72px)" }}>
        <ReviewQuote review={reviewQuote("estrella-de-david-ruby-mendoza", lang)} />
      </div>
      <AdsBanner />
      <QuoteBuilder />
      {lang === "es" && (
        <section id="guia-precios" className="band" aria-label="Guía para cotizar una página web" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className={article.prose} style={{ maxWidth: 900 }}>
              <ArticleBody blocks={parseMarkdown(PRICING_GUIDE_ES)} />
            </div>
          </div>
        </section>
      )}
      <CompareTable />
      <Faq />
      <JsonLd
        data={graph(
          breadcrumbs(lang, [{ name: t.nav.pricing, path: "/precios" }]),
          faqPage(t.pricing.faq.items),
          {
            "@type": "OfferCatalog",
            "@id": `${url}#catalog`,
            name: t.meta.pricing.title,
            url,
            itemListElement: PLANS.flatMap((p) => {
              const price = offerPrice(p, lang);
              if (!price) return [];
              return [
                {
                  "@type": "Offer",
                  name: t.pricing.plans[p.id].name,
                  description: t.pricing.plans[p.id].pitch,
                  priceCurrency: price.currency,
                  priceSpecification: { "@type": "PriceSpecification", minPrice: price.amount, priceCurrency: price.currency },
                  seller: { "@id": `${SITE.url}/#organization` },
                },
              ];
            }),
          },
        )}
      />
    </>
  );
}
