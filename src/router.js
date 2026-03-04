import { HomePage } from './pages/HomePage.js';
import { ServicePage } from './pages/ServicePage.js';
import { StylistPage } from './pages/StylistPage.js';
import { ShopPage } from './pages/ShopPage.js';
import { BookingPage } from './pages/BookingPage.js';
import { TeamDirectoryPage } from './pages/TeamDirectoryPage.js';
import { BlogIndexPage } from './pages/BlogIndexPage.js';
import { BlogPostPage } from './pages/BlogPostPage.js';
import { IndividualServicePage } from './pages/IndividualServicePage.js';
import { AboutPage } from './pages/AboutPage.js';
import { ContactPage } from './pages/ContactPage.js';

const routes = {
    '/': HomePage,
    '/services': ServicePage,
    '/the-team': TeamDirectoryPage,
    '/shop': ShopPage,
    '/book': BookingPage,
    '/blog': BlogIndexPage,
    '/about': AboutPage,
    '/about-adayshia': AboutPage,
    '/contact': ContactPage,
    '/policies-faq': () => `
        <div class="section container" style="max-width: 800px; padding: 5rem 1rem;">
            <h1 style="margin-bottom: 0.5rem;">Policies &amp; FAQ</h1>
            <p style="color: #666; font-size: 1.05rem; margin-bottom: 3rem; border-bottom: 1px solid #eee; padding-bottom: 2rem;">Last updated March 2026 — Please review our policies before booking.</p>

            <h2 style="font-size: 1.4rem; margin-bottom: 1rem;">Cancellation &amp; No-Show Policy</h2>
            <p style="line-height: 1.8; margin-bottom: 2rem;">We understand that life happens. We ask that you give us <strong>24 hours notice</strong> if you need to cancel or reschedule your appointment. Cancellations under 24 hours forfeit the deposit paid at booking. Repeat no-shows may be asked to prepay in full for future appointments.</p>

            <h2 style="font-size: 1.4rem; margin-bottom: 1rem;">Late Arrivals</h2>
            <p style="line-height: 1.8; margin-bottom: 2rem;">If you arrive more than <strong>15 minutes late</strong>, your appointment may need to be rescheduled to protect the next client's time. Please text ahead if you're running behind — we always do our best to accommodate.</p>

            <h2 style="font-size: 1.4rem; margin-bottom: 1rem;">Hair Requirements</h2>
            <p style="line-height: 1.8; margin-bottom: 2rem;">All clients must arrive with hair <strong>fully washed and completely dry</strong> unless otherwise specified. Hair that is not prepped may result in rescheduling or an additional prep fee.</p>

            <h2 style="font-size: 1.4rem; margin-bottom: 1rem;">Hair Extensions</h2>
            <p style="line-height: 1.8; margin-bottom: 2rem;">Extensions are <strong>not provided</strong>. Clients are responsible for purchasing and bringing all necessary hair extensions, bundles, closures, or frontals to the appointment. Adayshia can provide guidance on quantity and type — just ask when booking!</p>

            <h2 style="font-size: 1.4rem; margin-bottom: 1rem;">Frequently Asked Questions</h2>
            <p style="font-weight: bold; margin-bottom: 0.25rem;">Do I need an appointment?</p>
            <p style="line-height: 1.8; margin-bottom: 1.5rem;">Yes — all services are by appointment only. <a href="/book" style="color: var(--c-rose); font-weight: bold;">Book online here.</a></p>

            <p style="font-weight: bold; margin-bottom: 0.25rem;">Where are you located?</p>
            <p style="line-height: 1.8; margin-bottom: 1.5rem;">A Deja Vu Experience is a <strong>home-based private suite</strong> in Waxahachie, TX. Your exact address is sent the day before your appointment via text message.</p>

            <p style="font-weight: bold; margin-bottom: 0.25rem;">Can I bring food and drinks?</p>
            <p style="line-height: 1.8; margin-bottom: 1.5rem;">Yes! Food, drinks, and working from your laptop during your appointment are all welcome. We want you to be comfortable.</p>

            <p style="font-weight: bold; margin-bottom: 0.25rem;">What forms of payment are accepted?</p>
            <p style="line-height: 1.8; margin-bottom: 2rem;">We accept Cash App, Zelle, Apple Pay, and cash. Please be prepared with your payment method at the end of your appointment.</p>

            <div style="margin-top: 3rem; padding: 2rem; background: var(--c-rose-light); border-radius: 8px; text-align: center;">
                <h3 style="margin-bottom: 0.5rem;">Still have questions?</h3>
                <p style="margin-bottom: 1.5rem;">DM @adejavuexperience on Instagram or reach out via the contact page.</p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="/contact" class="btn btn-primary">Contact Adayshia</a>
                    <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" class="btn btn-instagram">📸 @adejavuexperience</a>
                </div>
            </div>
        </div>
    `
};

// Simple pattern matcher for dynamic routes like /services/haircut
function matchRoute(path) {
    if (routes[path]) {
        return routes[path];
    }

    if (path.startsWith('/services/')) {
        const parts = path.split('/services/')[1].split('/');
        if (parts.length === 2 && parts[1] !== '') {
            // It's a nested specific service! e.g. /services/haircut-and-style/womens-cut
            return () => IndividualServicePage({ categorySlug: parts[0], serviceSlug: parts[1] });
        } else {
            // Just a category page
            return () => ServicePage({ slug: parts[0] });
        }
    }

    if (path.startsWith('/the-team/')) {
        const slug = path.split('/the-team/')[1];
        return () => StylistPage({ slug });
    }

    if (path.startsWith('/shop/')) {
        const slug = path.split('/shop/')[1];
        return () => ShopPage({ slug });
    }

    if (path.startsWith('/blog/')) {
        const slug = path.split('/blog/')[1];
        return () => BlogPostPage({ slug });
    }

    return () => `
        <div class="section container" style="text-align: center; padding: 8rem 1rem;">
            <h1 style="font-size: 5rem; margin-bottom: 0; color: var(--c-sage);">404</h1>
            <h2 style="margin-bottom: 1rem;">Page Not Found</h2>
            <p style="color: #666; margin-bottom: 2rem;">The page you are looking for doesn't exist or may have moved.</p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="/" class="btn btn-primary">← Back to Home</a>
                <a href="/book" class="btn btn-outline">Book Appointment</a>
            </div>
        </div>
    `;
}

function renderRoute() {
    const path = window.location.pathname;
    const renderFunction = matchRoute(path);
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.innerHTML = renderFunction({ slug: '' }); // Pass empty slug when doing exact match just in case, though handled dynamically.
        // Ensure we scroll to top on nav
        window.scrollTo(0, 0);
    }
}

export function initRouter() {
    window.addEventListener('popstate', renderRoute);

    // Intercept link clicks for SPA routing
    document.body.addEventListener('click', e => {
        // Find closest anchor tag
        const link = e.target.closest('a');
        if (link) {
            const href = link.getAttribute('href');
            // Only intercept internal links
            if (href && href.startsWith('/')) {
                e.preventDefault();
                window.history.pushState(null, '', href);
                renderRoute();
            }
        }
    });

    // Initial render
    renderRoute();
}
