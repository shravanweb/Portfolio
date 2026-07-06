export const ADSENSE_ALLOWED_PATHS = ['/'];

export const ADSENSE_BLOCKED_PATHS = [
    '/contact',
    '/contact-us',
    '/about',
    '/about-us',
    '/terms',
    '/terms-and-conditions',
    '/privacy',
    '/privacy-policy',
    '/disclaimer',
    '/cookie-policy',
    '/cookies',
];

export const isAdSenseAllowedPath = (pathname) => ADSENSE_ALLOWED_PATHS.includes(pathname);

export const isAdSenseBlockedPath = (pathname) => ADSENSE_BLOCKED_PATHS.includes(pathname);

export const cleanupAdSense = () => {
    document.querySelectorAll('script[src*="adsbygoogle"]').forEach((script) => script.remove());
    document.querySelectorAll('ins.adsbygoogle').forEach((element) => element.remove());
    document.querySelectorAll('[data-ad-status]').forEach((element) => element.remove());

    if (window.adsbygoogle) {
        window.adsbygoogle = [];
    }
};
