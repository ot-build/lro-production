export function trackPageView(url) {
    try {
        window.gtag('config', 'UA-146911573-1', {
            page_location: url
        });
    } catch (error) {

    }
}