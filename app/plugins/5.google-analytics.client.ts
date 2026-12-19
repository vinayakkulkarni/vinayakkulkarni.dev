import type { GtagHandle } from '~/types/analytics';
import { isAutomationBrowser } from '~/utils/automation-browser';

/**
 * GA4 through Google's own gtag.js snippet. `@nuxt/scripts` (which loaded it
 * before) fails `nuxt prepare` on Nuxt 5, so this is the official snippet: a
 * `dataLayer` queue and `gtag()` stub set before the async script arrives.
 */
export default defineNuxtPlugin(() => {
  const gtagId = useRuntimeConfig().public.gtagId;
  const ga: GtagHandle | undefined =
    gtagId && !isAutomationBrowser() ? bootGtag(gtagId) : undefined;

  return { provide: { ga } };
});

function bootGtag(id: string): GtagHandle {
  window.dataLayer = window.dataLayer ?? [];
  const queue = window.dataLayer;
  window.gtag = (...args: unknown[]) => {
    queue.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);

  useHead({
    script: [
      { src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true },
    ],
  });

  return {
    event: (name, params) => window.gtag?.('event', name, params),
  };
}
