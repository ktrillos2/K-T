"use client";

import { useEffect } from "react";
import Script from "next/script";
import { trackEvent, WHATSAPP_LINK_SELECTOR } from "@/lib/analytics";

/** Google Analytics 4: propiedad kytcode.lat de la cuenta K&T CODE (contactoktweb). Siempre activa. */
const GA_MAIN_ID = "G-YH1B8TVGWE";
/** ID anterior definido en Vercel (NEXT_PUBLIC_GA_ID): se sigue enviando en paralelo para no cortar su historial. */
const GA_EXTRA_ID = /^G-[A-Z0-9]{6,12}$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "") && process.env.NEXT_PUBLIC_GA_ID !== GA_MAIN_ID ? process.env.NEXT_PUBLIC_GA_ID : undefined;
const GA_ID = GA_MAIN_ID;
/** Píxel de Meta: se activa al definir NEXT_PUBLIC_META_PIXEL_ID en Vercel (solo dígitos). */
const PIXEL_ID = /^\d{5,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "") ? process.env.NEXT_PUBLIC_META_PIXEL_ID : undefined;

function linkLocation(link: Element): string {
  const tagged = link.closest<HTMLElement>("[data-track]")?.dataset.track;
  if (tagged) return tagged;
  // El inicio de cada página (data-hero) también es un <header>: va antes que el menú para no mezclarlos.
  if (link.closest("[data-hero]")) return "hero";
  if (link.closest("header, nav")) return "menu";
  if (link.closest("footer")) return "pie";
  if (link.closest("article")) return "articulo";
  return "contenido";
}

/** Google Analytics y el registro de clics reales en WhatsApp, con un solo oyente para todos los enlaces del sitio. */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID && !PIXEL_ID) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(WHATSAPP_LINK_SELECTOR);
      if (!link) return;
      const service = link.closest<HTMLElement>("[data-service]")?.dataset.service;
      trackEvent("whatsapp_click", { location: linkLocation(link), ...(service ? { service } : {}) });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID && !PIXEL_ID) return null;
  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("js",new Date());gtag("config","${GA_ID}");${GA_EXTRA_ID ? `gtag("config","${GA_EXTRA_ID}");` : ""}`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${PIXEL_ID}");fbq("track","PageView");`}
        </Script>
      )}
    </>
  );
}
