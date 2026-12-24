"use client";

import { useEffect } from "react";

// Sends call and WhatsApp clicks to GA4, using the Google tag that the site's
// Tag Manager container loads. Listens on the document so the floating buttons, menu and footer
// count too. Import these events into Google Ads to use them as conversions.
// Events must name the property: without send_to, Tag Manager drops them.
const GA4_ID = "G-7802JDP9M8";

type TrackedWindow = Window & { dataLayer?: unknown[] };

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  const w = window as TrackedWindow;
  w.dataLayer = w.dataLayer || [];
  // gtag.js only recognises the `arguments` object, not a plain array.
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}

export default function CampaignTracking({ campaign }: { campaign: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "call_click"
        : href.startsWith("https://wa.me/")
          ? "whatsapp_click"
          : href === "#packages"
            ? "package_view"
            : null;
      if (!event) return;
      gtag("event", event, {
        send_to: GA4_ID,
        campaign_page: campaign,
        event_label: link?.getAttribute("data-package") ?? href.split("?")[0],
        transport_type: "beacon",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [campaign]);

  return null;
}
