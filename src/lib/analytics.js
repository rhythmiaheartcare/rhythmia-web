/* Site analytics, with no cookies and nothing stored in the browser.

   - Vercel Web Analytics (see App.jsx) counts visitors, pages, referrers,
     countries and devices. It is cookieless by design.
   - PostHog adds what people click, heatmaps, session recordings and the
     buy funnel. `persistence: 'memory'` keeps its IDs in page memory only, so
     no cookie or local storage is written and no consent banner is needed.
     The trade-off: a visitor who reloads or comes back later counts as new
     in PostHog, so use Vercel for visitor numbers.

   Only the live site is tracked. Previews, localhost and the internal pages
   (print editors, review approval) are left out so they never skew the data.
   PostHog is loaded after the page, so it never slows the first view. */
const LIVE_HOSTS = ['rhythmiaheartcare.com', 'www.rhythmiaheartcare.com']
const INTERNAL_PATHS = /^\/(approve-review|[a-z-]*-editor)(\/|$)/

const isLive = typeof window !== 'undefined' && LIVE_HOSTS.includes(window.location.hostname)

export const isInternalPath = (path) => INTERNAL_PATHS.test(path)

/** Drops Vercel Analytics events from internal pages. */
export function vercelBeforeSend(event) {
    return isInternalPath(new URL(event.url).pathname) ? null : event
}

let started = false
let posthog = null
const queue = []

export function initAnalytics() {
    const key = import.meta.env.VITE_POSTHOG_KEY
    if (started || !isLive || !key) return
    started = true

    import('posthog-js').then(({ default: ph }) => {
        ph.init(key, {
            api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://eu.i.posthog.com',
            persistence: 'memory',
            person_profiles: 'identified_only', // nobody is identified, so no profiles
            capture_pageview: 'history_change',
            capture_pageleave: true,
            autocapture: true,
            enable_heatmaps: true,
            session_recording: {
                maskAllInputs: true,
            },
            before_send: (event) =>
                isInternalPath(window.location.pathname) ? null : event,
        })
        posthog = ph
        queue.splice(0).forEach(([name, props]) => track(name, props))
    }).catch(() => { /* analytics must never break the site */ })
}

/** Records a named event, e.g. track('checkout_clicked', { plan: 'subscription' }). */
export function track(name, props) {
    if (!started) return
    if (!posthog) { queue.push([name, props]); return }
    // sendBeacon survives the page being left straight after, as on checkout.
    posthog.capture(name, props, { transport: 'sendBeacon' })
}
