import Script from 'next/script';

// Google Analytics 4, added 3 Dec 2026 on Umang's instruction ("connecting to Google Analytics… So do that").
// Property "Bizgenix AI website" (566975383), stream bizgenix.ai, in the same Analytics account as umangratani.com.
// Disclosed in /privacy-policy, section 7.
// Loads only on the production host, after the page is interactive, so local and staging runs send nothing.
// Advertising signals are off for everyone. For visitors in the EEA, the UK and Switzerland the analytics
// cookie is off by default (Consent Mode), so Google receives cookieless pings only.
// Page views on client-side navigation come from the stream's Enhanced measurement (browser history events).
export const GA_MEASUREMENT_ID = 'G-ZJG49D7D2Q';

const NO_COOKIE_REGIONS = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];

export default function Analytics() {
  return (
    <Script id="ga4" strategy="afterInteractive">
      {`if (location.hostname === 'bizgenix.ai') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments);};
  gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'granted'});
  gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied', region:${JSON.stringify(NO_COOKIE_REGIONS)}});
  gtag('js', new Date());
  gtag('config', '${GA_MEASUREMENT_ID}');
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  document.head.appendChild(s);
}`}
    </Script>
  );
}

// Call from client components. Does nothing where the tag is not loaded (local, staging, blocked).
export function gaEvent(name: string, params: Record<string, string> = {}) {
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', name, params);
  } catch { /* analytics must never break a form */ }
}
