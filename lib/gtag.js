const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_TAG || 'G-ZR4KMK31T5'
export const GA_TRACKING_ID = /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : ''

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url) => {
    if (!GA_TRACKING_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return
    }
    window.gtag('config', GA_TRACKING_ID, {
        page_path: url,
    })
}

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({action, category, label, value}) => {
    if (!GA_TRACKING_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return
    }
    window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
    })
}
