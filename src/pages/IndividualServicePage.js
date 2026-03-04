import { SERVICES, TEAM } from '../data/db.js';
import { injectSEO } from '../seo.js';
import { sendServiceInquiry } from '../utils/emailConfig.js';

// Add-ons available per service category
const ADDONS_BY_CATEGORY = {
    'sew-ins': ['Curl Pattern Add-On', 'Boho Hair / Accent Braids', 'Color Touch-Up', 'Clip-In Bangs', 'Edge Design', 'Deep Conditioning Treatment'],
    'quick-weaves': ['Curl Refresh Add-On', 'Pin Curl Longevity Set', 'Edge Design', 'Trim Included', 'Color Rinse'],
    'knotless-braids': ['Boho / Curly Ends', 'Color Extensions', 'Triangle Parts', 'Edge Design', 'Butterfly Loc Ends', 'Braid Treatment Spray'],
    'sleek-styles': ['Flat Iron Finish', 'Diamond Part', 'Edge Design', 'Silk Press Upgrade', 'Color Rinse'],
    'wigs': ['Baby Hair Design', 'Bleached Knots', 'Tint / Color', 'Film-Ready Lace Melt', 'Custom Hairline', 'Wig Repair / Clean'],
    'quick-styles': ['Curl Refresh', 'Edge Design', 'Trim'],
    'default': ['Edge Design', 'Deep Conditioning Treatment', 'Curl Pattern', 'Color Rinse']
};

function getAddons(categoryId) {
    return ADDONS_BY_CATEGORY[categoryId] || ADDONS_BY_CATEGORY.default;
}

// Images to show per category for style gallery
const GALLERY_BY_CATEGORY = {
    'sew-ins': ['/images/portfolio/sew-in.jpg', '/images/portfolio/highlights-result.jpg', '/images/services/sew-ins.jpg'],
    'quick-weaves': ['/images/portfolio/quick-weave.jpg', '/images/services/quick-weaves.jpg', '/images/portfolio/highlights-result.jpg'],
    'knotless-braids': ['/images/portfolio/knotless-braids.jpg', '/images/services/knotless-braids.jpg', '/images/blog/knotless-braids.jpg'],
    'sleek-styles': ['/images/services/sleek-styles.jpg', '/images/portfolio/keratin-extensions-result.jpg', '/images/blog/sew-in-care.jpg'],
    'wigs': ['/images/services/wigs.jpg', '/images/promo/adayshia-wig.jpg', '/images/blog/wig-care.jpg'],
    'default': ['/images/promo/adayshia-studio.jpg', '/images/promo/adayshia-sew-in.jpg', '/images/promo/adayshia-braids.jpg']
};

function getGallery(categoryId) {
    return GALLERY_BY_CATEGORY[categoryId] || GALLERY_BY_CATEGORY.default;
}

export function IndividualServicePage({ categorySlug, serviceSlug }) {
    const category = SERVICES.find(s => s.id === categorySlug);
    const service = category ? category.pricing.find(p => p.slug === serviceSlug) : null;

    if (!category || !service) {
        return `
        <div class="container section text-center" style="padding: 8rem 1rem;">
            <h1 style="font-size: 4rem; color: var(--c-rose);">404</h1>
            <h2>Service Not Found</h2>
            <p style="margin-bottom: 2rem;">That service doesn't exist or may have moved.</p>
            <a href="/services" class="btn btn-primary">← Back to Services</a>
        </div>`;
    }

    // SEO
    injectSEO({
        title: `${service.name} | A Deja Vu Experience — Waxahachie, TX`,
        description: `${service.details || category.subtitle} Book ${service.name} with Adayshia at A Deja Vu Experience in Waxahachie, TX. Starting at ${service.price}.`,
        schema: {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": service.name,
            "description": service.details || category.subtitle,
            "offers": {
                "@type": "Offer",
                "price": service.price.replace(/[^0-9.]/g, ''),
                "priceCurrency": "USD"
            },
            "provider": {
                "@type": "LocalBusiness",
                "name": "A Deja Vu Experience",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Waxahachie",
                    "addressRegion": "TX",
                    "postalCode": "75165",
                    "addressCountry": "US"
                },
                "url": "https://adejavuexperience.as.me/schedule/7d7c90a0"
            }
        }
    });

    const addons = getAddons(categorySlug);
    const gallery = getGallery(categorySlug);
    const stylist = TEAM[0];
    const formId = `service-intake-${categorySlug}-${serviceSlug}`;
    const modalId = `success-modal-${categorySlug}`;

    // Related services: other pricing options in same category (exclude self)
    const relatedServices = category.pricing.filter(p => p.slug !== serviceSlug).slice(0, 3);

    return `
    <div class="individual-service-page" style="background: var(--c-dark, #0d0008);">

        <!-- =========================================================
             1. HERO
             ========================================================= -->
        <section style="
            position: relative;
            background-image: linear-gradient(rgba(10,2,7,0.6) 0%, rgba(10,2,7,0.85) 100%), url(${category.img});
            background-size: cover;
            background-position: center;
            min-height: 52vh;
            display: flex;
            align-items: center;
            text-align: center;
            padding: 7rem 1rem 4rem;
            color: white;
        ">
            <div class="container" style="max-width: 900px;">
                <!-- Breadcrumb -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.75rem;">
                    <a href="/services" style="color: var(--c-rose-mid, #d4708a); text-decoration: none; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; font-weight: 600;">
                        ← All Services
                    </a>
                    <a href="/services/${categorySlug}" style="color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.85rem;">
                        ${category.name} →
                    </a>
                    <button onclick="
                        if(navigator.share){
                            navigator.share({title:'${service.name} at A Deja Vu Experience', url: window.location.href}).catch(()=>{});
                        } else {
                            navigator.clipboard.writeText(window.location.href);
                            this.textContent='✓ Copied!';
                            setTimeout(()=>this.textContent='Share',1800);
                        }
                    " style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: white; border-radius: 50px; padding: 0.4rem 1rem; font-size: 0.8rem; cursor: pointer; transition: background 0.2s;">
                        Share
                    </button>
                </div>

                <!-- Category label -->
                <span style="display: inline-block; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-primary, #c9a84c); font-weight: 700; margin-bottom: 0.75rem;">
                    ${category.name}
                </span>

                <h1 style="font-size: clamp(2.4rem, 5vw, 4rem); margin-bottom: 1.25rem; font-style: italic;">
                    ${service.name}
                </h1>
                <p style="font-size: 1.15rem; opacity: 0.85; max-width: 600px; margin: 0 auto 2rem;">
                    ${category.subtitle}
                </p>

                <!-- Price / Duration Badges -->
                <div style="display: inline-flex; gap: 0; border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; overflow: hidden; backdrop-filter: blur(8px); background: rgba(255,255,255,0.07);">
                    <div style="padding: 1rem 2rem; border-right: 1px solid rgba(255,255,255,0.15);">
                        <div style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7; margin-bottom: 0.25rem;">Starting At</div>
                        <div style="font-size: 1.8rem; font-weight: 800; color: var(--c-primary, #c9a84c);">${service.price}</div>
                    </div>
                    <div style="padding: 1rem 2rem;">
                        <div style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7; margin-bottom: 0.25rem;">Est. Time</div>
                        <div style="font-size: 1.8rem; font-weight: 800;">${service.duration || 'TBD'}</div>
                    </div>
                </div>

                <div style="margin-top: 2rem;">
                    <a href="#service-intake-form" style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 0.9rem 2.5rem; border-radius: 50px; font-weight: 700; font-size: 1rem; text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
                        Request This Service ↓
                    </a>
                </div>
            </div>
        </section>

        <!-- =========================================================
             2. MAIN CONTENT — Two Column
             ========================================================= -->
        <section style="background: white;">
            <div class="container" style="max-width: 1200px; padding: 5rem 1.5rem; display: grid; grid-template-columns: 1fr 420px; gap: 5rem; align-items: start;">

                <!-- LEFT: Deep Dive Content -->
                <div>
                    <!-- Service Overview -->
                    <div style="margin-bottom: 3rem;">
                        <span style="display: inline-block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose, #b5617a); font-weight: 700; margin-bottom: 0.5rem;">The Service</span>
                        <h2 style="font-size: 2rem; margin-bottom: 1.25rem; color: var(--c-charcoal, #1a1a1a);">Service Overview</h2>
                        <p style="font-size: 1.1rem; line-height: 1.9; color: #444; margin-bottom: 1.5rem;">
                            ${service.details || category.description}
                        </p>
                    </div>

                    <!-- Best Practice Block -->
                    ${service.bestPractice ? `
                    <div style="background: linear-gradient(135deg, #fdf6e8, #fef0d8); border-left: 4px solid var(--c-primary, #c9a84c); border-radius: 0 12px 12px 0; padding: 2rem 2rem 2rem 1.75rem; margin-bottom: 3rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
                            <span style="font-size: 1.3rem;">✨</span>
                            <strong style="font-size: 1rem; color: #7a5c00; text-transform: uppercase; letter-spacing: 1px;">Stylist's Best Practice</strong>
                        </div>
                        <p style="font-style: italic; color: #5a4200; line-height: 1.8; margin: 0; font-size: 1.05rem;">
                            "${service.bestPractice}"
                        </p>
                        <p style="font-size: 0.8rem; color: #9a7a30; margin: 0.75rem 0 0; font-weight: 600;">— Adayshia, A Deja Vu Experience</p>
                    </div>` : ''}

                    <!-- Prep Checklist -->
                    <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem; margin-bottom: 3rem;">
                        <h3 style="font-size: 1.2rem; margin-bottom: 1.25rem; color: var(--c-charcoal, #1a1a1a); display: flex; align-items: center; gap: 0.5rem;">
                            <span>📋</span> Before Your Appointment
                        </h3>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: #555;">
                                <span style="color: var(--c-rose, #b5617a); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem;">✓</span>
                                <span>Arrive with hair <strong>fully washed and completely dry</strong> — not damp, completely dry</span>
                            </li>
                            <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: #555;">
                                <span style="color: var(--c-rose, #b5617a); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem;">✓</span>
                                <span>Purchase and bring all extension hair, wigs, bundles, or closures ahead of time (not provided)</span>
                            </li>
                            <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: #555;">
                                <span style="color: var(--c-rose, #b5617a); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem;">✓</span>
                                <span>Your exact address will be texted to you <strong>the day before</strong> your appointment</span>
                            </li>
                            <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: #555;">
                                <span style="color: var(--c-rose, #b5617a); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem;">✓</span>
                                <span>Food, drinks, and laptops are welcome in the suite</span>
                            </li>
                            <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: #555;">
                                <span style="color: var(--c-rose, #b5617a); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem;">✓</span>
                                <span>Payment accepted: <strong>Cash App · Zelle · Apple Pay · Cash</strong></span>
                            </li>
                        </ul>
                    </div>

                    <!-- Style Gallery -->
                    <div style="margin-bottom: 3rem;">
                        <span style="display: inline-block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose, #b5617a); font-weight: 700; margin-bottom: 0.5rem;">The Work</span>
                        <h3 style="font-size: 1.6rem; margin-bottom: 1.25rem; color: var(--c-charcoal, #1a1a1a);">Style Inspiration</h3>
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem;">
                            ${gallery.map((img, i) => `
                            <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
                               style="display: block; aspect-ratio: 1; border-radius: 10px; overflow: hidden; position: relative; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                <img src="${img}" alt="Style inspiration ${i + 1}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s;" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'" />
                                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%); opacity: 0; transition: opacity 0.3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0'">
                                    <span style="position: absolute; bottom: 0.5rem; left: 0.5rem; color: white; font-size: 0.7rem; font-weight: 600;">📸 See on Instagram</span>
                                </div>
                            </a>`).join('')}
                        </div>
                        <p style="font-size: 0.8rem; color: #999; margin-top: 0.75rem; text-align: center;">
                            Follow <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" style="color: var(--c-rose, #b5617a); font-weight: 600;">@adejavuexperience</a> for daily transformation posts and reels
                        </p>
                    </div>

                    <!-- Related Services in same category -->
                    ${relatedServices.length > 0 ? `
                    <div>
                        <span style="display: inline-block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose, #b5617a); font-weight: 700; margin-bottom: 0.5rem;">More Options</span>
                        <h3 style="font-size: 1.5rem; margin-bottom: 1.25rem; color: var(--c-charcoal, #1a1a1a);">Other ${category.name} Services</h3>
                        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                            ${relatedServices.map(rel => `
                            <a href="/services/${categorySlug}/${rel.slug}"
                               style="display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; border: 1px solid #e5e7eb; border-radius: 10px; text-decoration: none; color: inherit; transition: all 0.2s; background: white;"
                               onmouseover="this.style.borderColor='var(--c-rose)'; this.style.background='#fff5f7';"
                               onmouseout="this.style.borderColor='#e5e7eb'; this.style.background='white';">
                                <div>
                                    <strong style="display: block; font-size: 1rem; color: var(--c-charcoal, #1a1a1a);">${rel.name}</strong>
                                    ${rel.duration ? `<span style="font-size: 0.82rem; color: #888;">⏱ ${rel.duration}</span>` : ''}
                                </div>
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <strong style="color: var(--c-rose, #b5617a); font-size: 1.1rem;">${rel.price}</strong>
                                    <span style="color: var(--c-rose, #b5617a); font-weight: bold;">→</span>
                                </div>
                            </a>`).join('')}
                        </div>
                    </div>` : ''}
                </div>

                <!-- RIGHT: Sticky Intake Form -->
                <div id="service-intake-form" style="position: sticky; top: 1.5rem;">
                    <div style="background: #0d0008; border-radius: 20px; padding: 2.5rem; box-shadow: 0 20px 60px rgba(0,0,0,0.2);">
                        <div style="margin-bottom: 1.75rem;">
                            <span style="display: inline-block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-primary, #c9a84c); font-weight: 700; margin-bottom: 0.4rem;">Request This Service</span>
                            <h3 style="color: white; font-size: 1.4rem; margin: 0; font-style: italic;">Let's Make It Happen 💕</h3>
                            <p style="color: rgba(255,255,255,0.5); font-size: 0.85rem; margin: 0.5rem 0 0;">Adayshia will respond within 24 hours via email or Instagram DM.</p>
                        </div>

                        <form id="${formId}" novalidate style="display: flex; flex-direction: column; gap: 1rem;">

                            <!-- Pre-filled Service (read-only) -->
                            <div style="background: rgba(201,168,76,0.12); border: 1px solid rgba(201,168,76,0.3); border-radius: 10px; padding: 0.85rem 1rem;">
                                <div style="font-size: 0.68rem; text-transform: uppercase; letter-spacing: 2px; color: var(--c-primary, #c9a84c); margin-bottom: 0.2rem;">Requested Service</div>
                                <div style="color: white; font-weight: 700; font-size: 0.95rem;">${service.name}</div>
                                <div style="color: rgba(255,255,255,0.5); font-size: 0.78rem;">${category.name} · ${service.price} · ${service.duration || 'Duration TBD'}</div>
                            </div>

                            <!-- Name row -->
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                <div>
                                    <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">First Name *</label>
                                    <input type="text" name="firstName" required placeholder="e.g. Kiara"
                                        style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; transition: border-color 0.2s;"
                                        onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                        onblur="this.style.borderColor='rgba(255,255,255,0.15)'"/>
                                </div>
                                <div>
                                    <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Last Name *</label>
                                    <input type="text" name="lastName" required placeholder="e.g. Johnson"
                                        style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; transition: border-color 0.2s;"
                                        onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                        onblur="this.style.borderColor='rgba(255,255,255,0.15)'"/>
                                </div>
                            </div>

                            <!-- Email -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Email Address *</label>
                                <input type="email" name="email" required placeholder="you@example.com"
                                    style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; transition: border-color 0.2s;"
                                    onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                    onblur="this.style.borderColor='rgba(255,255,255,0.15)'"/>
                            </div>

                            <!-- Phone -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Phone Number</label>
                                <input type="tel" name="phone" placeholder="(555) 000-0000"
                                    style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; transition: border-color 0.2s;"
                                    onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                    onblur="this.style.borderColor='rgba(255,255,255,0.15)'"/>
                            </div>

                            <!-- Desired Look -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Describe Your Desired Look *</label>
                                <textarea name="desiredLook" required rows="3" placeholder="Tell me what you're envisioning — length, texture, color, vibe, occasion…"
                                    style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; resize: vertical; box-sizing: border-box; transition: border-color 0.2s; font-family: inherit;"
                                    onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                    onblur="this.style.borderColor='rgba(255,255,255,0.15)'"></textarea>
                            </div>

                            <!-- Style Inspo Links -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Style Inspiration Links</label>
                                <input type="text" name="inspoLinks" placeholder="Paste Instagram, Pinterest, or TikTok links here…"
                                    style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; transition: border-color 0.2s;"
                                    onfocus="this.style.borderColor='var(--c-rose, #b5617a)'"
                                    onblur="this.style.borderColor='rgba(255,255,255,0.15)'"/>
                            </div>

                            <!-- Photo Upload -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">Upload Style Photos (optional)</label>
                                <label for="${formId}-photos" style="display: flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.25); border-radius: 8px; padding: 1rem; cursor: pointer; transition: border-color 0.2s;"
                                    onmouseover="this.style.borderColor='var(--c-rose, #b5617a)'"
                                    onmouseout="this.style.borderColor='rgba(255,255,255,0.25)'">
                                    <span style="font-size: 1.5rem;">📎</span>
                                    <div>
                                        <div style="color: rgba(255,255,255,0.75); font-size: 0.85rem; font-weight: 600;">Click to upload photos</div>
                                        <div style="color: rgba(255,255,255,0.35); font-size: 0.72rem;">JPG, PNG, HEIC · Max 3 photos · 5MB each</div>
                                    </div>
                                </label>
                                <input type="file" id="${formId}-photos" name="photos" multiple accept="image/*" style="display: none;"
                                    onchange="
                                        const files = Array.from(this.files);
                                        const label = document.querySelector('label[for=\\'${formId}-photos\\']');
                                        const countEl = document.getElementById('${formId}-photo-count');
                                        if (countEl) countEl.textContent = files.length > 0 ? files.length + ' photo(s) selected ✓' : '';
                                    "/>
                                <div id="${formId}-photo-count" style="font-size: 0.78rem; color: var(--c-primary, #c9a84c); margin-top: 0.35rem; padding-left: 0.25rem;"></div>
                            </div>

                            <!-- Add-ons -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.6rem;">Add-Ons (select all that apply)</label>
                                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                                    ${addons.map(addon => `
                                    <label style="display: flex; align-items: center; gap: 0.4rem; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 0.4rem 0.9rem; cursor: pointer; font-size: 0.8rem; color: rgba(255,255,255,0.75); transition: all 0.2s; user-select: none;"
                                        onmouseover="this.style.borderColor='var(--c-rose, #b5617a)'; this.style.color='white';"
                                        onmouseout="if(!this.querySelector('input').checked){this.style.borderColor='rgba(255,255,255,0.12)'; this.style.color='rgba(255,255,255,0.75)';}">
                                        <input type="checkbox" name="addons" value="${addon}"
                                            style="accent-color: var(--c-rose, #b5617a); width: 13px; height: 13px;"
                                            onchange="
                                                const lbl = this.closest('label');
                                                if(this.checked){lbl.style.background='rgba(181,97,122,0.2)'; lbl.style.borderColor='var(--c-rose,#b5617a)'; lbl.style.color='white';}
                                                else{lbl.style.background='rgba(255,255,255,0.06)'; lbl.style.borderColor='rgba(255,255,255,0.12)'; lbl.style.color='rgba(255,255,255,0.75)';}
                                            "/>
                                        ${addon}
                                    </label>`).join('')}
                                </div>
                            </div>

                            <!-- Payment Method -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.6rem;">Preferred Payment Method</label>
                                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                                    ${['Cash App', 'Zelle', 'Apple Pay', 'Cash'].map((method, i) => `
                                    <label style="display: flex; align-items: center; gap: 0.4rem; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 0.4rem 1rem; cursor: pointer; font-size: 0.82rem; color: rgba(255,255,255,0.75); transition: all 0.2s; user-select: none;">
                                        <input type="radio" name="paymentMethod" value="${method}" ${i === 0 ? 'checked' : ''}
                                            style="accent-color: var(--c-rose, #b5617a);" />
                                        ${method}
                                    </label>`).join('')}
                                </div>
                            </div>

                            <!-- Referral Source -->
                            <div>
                                <label style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.55); margin-bottom: 0.35rem;">How Did You Hear About Us?</label>
                                <select name="referralSource"
                                    style="width: 100%; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 0.75rem 1rem; color: white; font-size: 0.9rem; outline: none; box-sizing: border-box; appearance: none; cursor: pointer;">
                                    <option value="" style="background: #1a0a12;">Select one…</option>
                                    <option value="Instagram" style="background: #1a0a12;">Instagram</option>
                                    <option value="TikTok" style="background: #1a0a12;">TikTok</option>
                                    <option value="Google Search" style="background: #1a0a12;">Google Search</option>
                                    <option value="Friend / Referral" style="background: #1a0a12;">Friend / Referral</option>
                                    <option value="Returning Client" style="background: #1a0a12;">Returning Client</option>
                                    <option value="Other" style="background: #1a0a12;">Other</option>
                                </select>
                            </div>

                            <!-- CC toggle -->
                            <label style="display: flex; align-items: center; gap: 0.75rem; cursor: pointer; padding: 0.75rem; background: rgba(255,255,255,0.04); border-radius: 8px;">
                                <input type="checkbox" name="sendCopy" checked style="accent-color: var(--c-rose, #b5617a); width: 16px; height: 16px; flex-shrink: 0;"/>
                                <span style="font-size: 0.82rem; color: rgba(255,255,255,0.65); line-height: 1.4;">
                                    Send me a confirmation copy to my email
                                </span>
                            </label>

                            <!-- Error Message -->
                            <div id="${formId}-error" style="display: none; background: rgba(220,50,50,0.15); border: 1px solid rgba(220,50,50,0.4); border-radius: 8px; padding: 0.85rem 1rem; color: #ff8080; font-size: 0.85rem;"></div>

                            <!-- Submit -->
                            <button type="button" id="${formId}-submit"
                                onclick="window.__submitServiceForm('${formId}', '${service.name}', '${category.name}', '${modalId}')"
                                style="width: 100%; background: var(--c-rose, #b5617a); color: white; border: none; border-radius: 50px; padding: 1.1rem; font-size: 1rem; font-weight: 700; cursor: pointer; transition: all 0.25s; letter-spacing: 0.5px;"
                                onmouseover="this.style.background='#9d4d64'; this.style.transform='scale(1.02)'"
                                onmouseout="this.style.background='var(--c-rose, #b5617a)'; this.style.transform='scale(1)'">
                                Request This Service →
                            </button>

                            <p style="text-align: center; font-size: 0.75rem; color: rgba(255,255,255,0.3); margin: 0;">
                                Or book instantly at
                                <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" style="color: var(--c-primary, #c9a84c);">adejavuexperience.as.me ↗</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        <!-- =========================================================
             3. Stylist Bio Strip
             ========================================================= -->
        <section style="background: #0d0008; padding: 5rem 1rem; color: white;">
            <div class="container" style="max-width: 900px; display: grid; grid-template-columns: auto 1fr; gap: 3rem; align-items: center;">
                <div style="width: 160px; height: 160px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c-primary, #c9a84c); flex-shrink: 0;">
                    <img src="${stylist.img}" alt="Adayshia — A Deja Vu Experience"
                         style="width: 100%; height: 100%; object-fit: cover;"
                         onerror="this.src='/images/promo/adayshia-studio.jpg'" />
                </div>
                <div>
                    <span style="display: inline-block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-primary, #c9a84c); font-weight: 700; margin-bottom: 0.5rem;">Your Stylist</span>
                    <h2 style="color: white; font-size: 2rem; margin-bottom: 0.75rem; font-style: italic;">Hey Beautiful, I'm Adayshia 💕</h2>
                    <p style="color: rgba(255,255,255,0.65); line-height: 1.8; margin-bottom: 1.5rem; max-width: 600px; font-size: 0.95rem;">
                        ${stylist.bio}
                    </p>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                           style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 0.9rem 2rem; border-radius: 50px; font-weight: 700; font-size: 0.95rem; text-decoration: none;">
                            Book Now ↗
                        </a>
                        <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
                           style="display: inline-block; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 0.9rem 2rem; border-radius: 50px; font-weight: 600; font-size: 0.95rem; text-decoration: none;">
                            📸 @adejavuexperience
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- =========================================================
             4. SUCCESS MODAL
             ========================================================= -->
        <div id="${modalId}" style="display: none; position: fixed; inset: 0; background: rgba(5,0,10,0.85); z-index: 9999; align-items: center; justify-content: center; backdrop-filter: blur(6px);">
            <div style="background: #0d0008; border: 1px solid rgba(201,168,76,0.3); border-radius: 24px; padding: 3.5rem 2.5rem; max-width: 480px; width: 90%; text-align: center; box-shadow: 0 30px 80px rgba(0,0,0,0.5); position: relative; animation: slideUp 0.35s ease;">
                <button onclick="document.getElementById('${modalId}').style.display='none'"
                    style="position: absolute; top: 1.25rem; right: 1.25rem; background: rgba(255,255,255,0.07); border: none; width: 34px; height: 34px; border-radius: 50%; font-size: 1.1rem; cursor: pointer; color: rgba(255,255,255,0.6); display: flex; align-items: center; justify-content: center;">×</button>

                <div style="font-size: 3.5rem; margin-bottom: 1.25rem;">🎉</div>
                <h3 style="color: white; font-size: 1.8rem; margin-bottom: 0.75rem; font-style: italic;">Request Sent!</h3>
                <p style="color: rgba(255,255,255,0.65); line-height: 1.8; margin-bottom: 1.75rem; font-size: 0.95rem;">
                    Adayshia will review your request and reach out within <strong style="color: var(--c-primary, #c9a84c);">24 hours</strong> via email or Instagram DM. A confirmation copy was sent to your email if you selected that option.
                </p>

                <div style="background: rgba(255,255,255,0.05); border-radius: 12px; padding: 1.25rem; margin-bottom: 1.75rem; border: 1px solid rgba(255,255,255,0.08);">
                    <p style="color: rgba(255,255,255,0.5); font-size: 0.82rem; margin: 0 0 0.5rem;">For faster response, DM her on Instagram:</p>
                    <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
                       style="color: var(--c-primary, #c9a84c); font-weight: 700; font-size: 1.05rem; text-decoration: none;">@adejavuexperience ↗</a>
                </div>

                <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
                    <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                       style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 0.85rem 1.75rem; border-radius: 50px; font-weight: 700; font-size: 0.9rem; text-decoration: none;">
                        Book Now ↗
                    </a>
                    <button onclick="document.getElementById('${modalId}').style.display='none'"
                        style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: white; padding: 0.85rem 1.75rem; border-radius: 50px; font-size: 0.9rem; cursor: pointer;">
                        Close
                    </button>
                </div>
            </div>
        </div>

    </div>

    <!-- Form Submit Logic -->
    <script>
    window.__submitServiceForm = async function(formId, serviceName, categoryName, modalId) {
        const form    = document.getElementById(formId);
        const btn     = document.getElementById(formId + '-submit');
        const errorEl = document.getElementById(formId + '-error');

        if (!form) return;
        errorEl.style.display = 'none';

        // --- Validation ---
        const firstName   = form.querySelector('[name="firstName"]').value.trim();
        const lastName    = form.querySelector('[name="lastName"]').value.trim();
        const email       = form.querySelector('[name="email"]').value.trim();
        const desiredLook = form.querySelector('[name="desiredLook"]').value.trim();

        if (!firstName || !lastName) {
            errorEl.textContent = 'Please enter your first and last name.';
            errorEl.style.display = 'block';
            form.querySelector('[name="firstName"]').focus();
            return;
        }
        if (!email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
            errorEl.textContent = 'Please enter a valid email address.';
            errorEl.style.display = 'block';
            form.querySelector('[name="email"]').focus();
            return;
        }
        if (!desiredLook) {
            errorEl.textContent = 'Please describe your desired look so Adayshia can prepare for you!';
            errorEl.style.display = 'block';
            form.querySelector('[name="desiredLook"]').focus();
            return;
        }

        // --- Collect form data ---
        const phone       = form.querySelector('[name="phone"]').value.trim();
        const inspoLinks  = form.querySelector('[name="inspoLinks"]').value.trim();
        const sendCopy    = form.querySelector('[name="sendCopy"]').checked;
        const payment     = form.querySelector('[name="paymentMethod"]:checked')?.value || 'Not specified';
        const referral    = form.querySelector('[name="referralSource"]').value || 'Not specified';
        const addonBoxes  = form.querySelectorAll('[name="addons"]:checked');
        const addons      = Array.from(addonBoxes).map(cb => cb.value);

        // --- Photo to base64 ---
        const photoInput = document.getElementById(formId + '-photos');
        const files      = photoInput ? Array.from(photoInput.files).slice(0, 3) : [];
        let photoData    = '';
        if (files.length > 0) {
            const readers = files.map(f => new Promise(resolve => {
                const reader = new FileReader();
                reader.onload = e => resolve(f.name + ': ' + e.target.result.substring(0, 200) + '...(encoded)');
                reader.readAsDataURL(f);
            }));
            const results = await Promise.all(readers);
            photoData = results.join('\\n---\\n');
        }

        // --- Loading state ---
        btn.disabled = true;
        btn.textContent = 'Sending…';
        btn.style.opacity = '0.7';

        try {
            // Dynamic import of sendServiceInquiry
            const { sendServiceInquiry } = await import('/src/utils/emailConfig.js');
            await sendServiceInquiry({
                serviceName, categoryName, firstName, lastName,
                email, phone, desiredLook, inspoLinks,
                addons, paymentMethod: payment, referralSource: referral,
                sendCopy, photoCount: files.length, photoData
            });

            // Show success modal
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'flex';
                modal.style.animation = 'fadeIn 0.3s ease';
            }
            form.reset();
            document.getElementById(formId + '-photo-count').textContent = '';

        } catch(err) {
            console.error('EmailJS error:', err);
            // If EmailJS not configured yet, still show success UX with a note
            const isConfigured = !String(err).includes('YOUR_EMAILJS');
            if (!isConfigured) {
                errorEl.innerHTML = '⚠️ Email service not yet configured. <a href="https://www.emailjs.com" target="_blank" style="color:var(--c-primary)">Set up EmailJS</a> and add your keys to <code>src/utils/emailConfig.js</code>.';
            } else {
                errorEl.textContent = 'Something went wrong sending your request. Please DM @adejavuexperience on Instagram.';
            }
            errorEl.style.display = 'block';
        } finally {
            btn.disabled = false;
            btn.textContent = 'Request This Service →';
            btn.style.opacity = '1';
        }
    };
    </script>
    `;
}
