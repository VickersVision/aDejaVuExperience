import { SERVICES } from '../data/db.js';
import { injectSEO } from '../seo.js';

// Category icon mapping
const CATEGORY_ICONS = {
  'sew-ins': '🧵',
  'quick-weaves': '⚡',
  'knotless-braids': '✨',
  'sleek-styles': '💎',
  'wigs': '👑',
  'quick-styles': '💅',
  'default': '✂️'
};

export function ServicePage({ slug }) {
  let serviceData = SERVICES.find(s => s.id === slug);
  if (!serviceData) {
    // If no slug, show the full services listing
    return renderAllServices();
  }

  const icon = CATEGORY_ICONS[slug] || CATEGORY_ICONS.default;

  injectSEO({
    title: `${serviceData.name} | A Deja Vu Experience — Waxahachie, TX`,
    description: `${serviceData.subtitle}. Expert ${serviceData.name.toLowerCase()} by Adayshia in Waxahachie, TX — luxury private suite. Book online today.`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": serviceData.name,
      "description": serviceData.subtitle,
      "provider": {
        "@type": "LocalBusiness",
        "name": "A Deja Vu Experience",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Waxahachie",
          "addressRegion": "TX",
          "postalCode": "75165",
          "addressCountry": "US"
        }
      }
    }
  });

  return `
    <div class="service-category-page" style="background: #0d0008;">

        <!-- ===================================================
             HERO
             =================================================== -->
        <section style="
            position: relative;
            background-image: linear-gradient(rgba(5,0,10,0.55) 0%, rgba(5,0,10,0.9) 100%), url('${serviceData.img}');
            background-size: cover;
            background-position: center;
            min-height: 55vh;
            display: flex;
            align-items: center;
            text-align: center;
            padding: 7rem 1rem 4rem;
            color: white;
        ">
            <div class="container" style="max-width: 800px;">
                <a href="/services" style="display: inline-block; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: rgba(255,255,255,0.5); text-decoration: none; margin-bottom: 1.5rem; transition: color 0.2s;" onmouseover="this.style.color='var(--c-rose, #b5617a)'" onmouseout="this.style.color='rgba(255,255,255,0.5)'">
                    ← All Services
                </a>
                <div style="font-size: 3rem; margin-bottom: 0.5rem;">${icon}</div>
                <h1 style="font-size: clamp(2.8rem, 5.5vw, 4.5rem); font-style: italic; margin-bottom: 1rem;">
                    ${serviceData.name}
                </h1>
                <p style="font-size: 1.2rem; opacity: 0.8; max-width: 600px; margin: 0 auto 2.5rem; line-height: 1.7;">
                    ${serviceData.subtitle}
                </p>
                <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                   style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 1rem 2.75rem; border-radius: 50px; font-weight: 700; font-size: 1rem; text-decoration: none; transition: all 0.25s;"
                   onmouseover="this.style.transform='scale(1.04)'; this.style.background='#9d4d64'"
                   onmouseout="this.style.transform='scale(1)'; this.style.background='var(--c-rose, #b5617a)'">
                    Book ${serviceData.name} ↗
                </a>
            </div>
        </section>

        <!-- ===================================================
             WHAT TO EXPECT BAR
             =================================================== -->
        <div style="background: var(--c-primary, #c9a84c); padding: 1.25rem 1.5rem;">
            <div class="container" style="max-width: 1100px; display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; align-items: center;">
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; font-weight: 600; color: #3a2800;">
                    <span>🚿</span> Arrive with hair washed &amp; fully dry
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; font-weight: 600; color: #3a2800;">
                    <span>💇</span> Bring all extension hair (not provided)
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; font-weight: 600; color: #3a2800;">
                    <span>💳</span> Cash App · Zelle · Apple Pay · Cash
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; font-weight: 600; color: #3a2800;">
                    <span>📍</span> Private suite · Waxahachie, TX
                </div>
            </div>
        </div>

        <!-- ===================================================
             SERVICE DETAIL + PRICING CARDS
             =================================================== -->
        <section style="background: white; padding: 5rem 1.5rem;">
            <div class="container" style="max-width: 1100px;">
                <div style="display: grid; grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: start;">

                    <!-- Left: Description -->
                    <div>
                        <span style="display: inline-block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose, #b5617a); font-weight: 700; margin-bottom: 0.5rem;">The Process</span>
                        <h2 style="font-size: 2.2rem; margin-bottom: 1.25rem; color: var(--c-charcoal, #1a1a1a);">How It Works</h2>
                        <p style="line-height: 1.9; color: #555; font-size: 1.05rem; margin-bottom: 1.5rem;">
                            ${serviceData.description}
                        </p>
                        <p style="line-height: 1.9; color: #555; font-size: 1rem;">
                            Every appointment begins with a quick consultation to confirm your vision. Make sure to bring all necessary hair products and extensions — Adayshia can advise on quantity and type when you reach out.
                        </p>

                        ${serviceData.extraContent ? `
                        <div style="margin-top: 2rem; background: #fdf6e8; border-left: 4px solid var(--c-primary, #c9a84c); border-radius: 0 10px 10px 0; padding: 1.75rem 1.75rem 1.75rem 1.5rem;">
                            <h3 style="color: #7a5c00; margin-bottom: 0.75rem; font-size: 1.1rem;">${serviceData.extraContent.title}</h3>
                            ${serviceData.extraContent.body.split('\n\n').map(p => `<p style="color: #5a4200; line-height: 1.8; margin-bottom: 0.75rem; font-size: 0.95rem;">${p}</p>`).join('')}
                        </div>` : ''}

                        <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                           style="display: inline-flex; align-items: center; gap: 0.5rem; background: var(--c-charcoal, #1a1a1a); color: white; padding: 1rem 2rem; border-radius: 50px; font-weight: 700; font-size: 0.95rem; text-decoration: none; margin-top: 2rem; transition: all 0.25s;"
                           onmouseover="this.style.background='var(--c-rose, #b5617a)'"
                           onmouseout="this.style.background='var(--c-charcoal, #1a1a1a)'">
                            Book a Consultation ↗
                        </a>
                    </div>

                    <!-- Right: Pricing Cards -->
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 1.25rem;">
                            <h3 style="font-size: 1.4rem; color: var(--c-charcoal, #1a1a1a);">Choose Your Service</h3>
                            <span style="font-size: 0.78rem; color: #999;">Click any service for details →</span>
                        </div>

                        <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                            ${serviceData.pricing.map((p, i) => {
    const link = p.slug ? `/services/${serviceData.id}/${p.slug}` : `https://adejavuexperience.as.me/schedule/7d7c90a0`;
    const isExternal = !p.slug;
    return `
                                <a href="${link}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
                                   style="
                                        display: block;
                                        padding: 1.5rem;
                                        border: 1px solid #e5e7eb;
                                        border-radius: 14px;
                                        text-decoration: none;
                                        color: inherit;
                                        background: white;
                                        transition: all 0.25s;
                                        position: relative;
                                        overflow: hidden;
                                   "
                                   onmouseover="this.style.borderColor='var(--c-rose, #b5617a)'; this.style.background='#fff5f7'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 24px rgba(181,97,122,0.15)';"
                                   onmouseout="this.style.borderColor='#e5e7eb'; this.style.background='white'; this.style.transform='translateY(0)'; this.style.boxShadow='none';">

                                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
                                        <div style="flex: 1;">
                                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
                                                <h4 style="margin: 0; font-size: 1.05rem; color: var(--c-charcoal, #1a1a1a);">${p.name}</h4>
                                                ${i === 0 ? '<span style="background: var(--c-rose, #b5617a); color: white; font-size: 0.65rem; font-weight: 700; padding: 0.15rem 0.6rem; border-radius: 20px; text-transform: uppercase; letter-spacing: 1px;">Popular</span>' : ''}
                                            </div>
                                            ${p.duration ? `<span style="font-size: 0.8rem; color: #888; display: flex; align-items: center; gap: 0.3rem;"><span>⏱</span> ${p.duration}</span>` : ''}
                                            ${p.details ? `<p style="font-size: 0.88rem; color: #666; margin: 0.6rem 0 0; line-height: 1.6;">${p.details}</p>` : ''}
                                        </div>
                                        <div style="text-align: right; flex-shrink: 0;">
                                            <div style="font-size: 1.4rem; font-weight: 800; color: var(--c-rose, #b5617a); display: block;">${p.price}</div>
                                            <span style="font-size: 0.78rem; color: var(--c-rose, #b5617a); font-weight: 600; display: flex; align-items: center; gap: 0.2rem; justify-content: flex-end; margin-top: 0.3rem;">
                                                ${p.slug ? 'See Details →' : 'Book Now ↗'}
                                            </span>
                                        </div>
                                    </div>
                                </a>`;
  }).join('')}
                        </div>

                        <p style="font-size: 0.8rem; color: #aaa; margin-top: 1rem; text-align: center; line-height: 1.6;">
                            *Pricing varies by hair length, density, and add-ons. Exact quote confirmed before service begins.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ===================================================
             CTA BOTTOM
             =================================================== -->
        <section style="background: #0d0008; padding: 5rem 1.5rem; text-align: center; color: white;">
            <div class="container" style="max-width: 650px;">
                <span style="display: inline-block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-primary, #c9a84c); font-weight: 700; margin-bottom: 0.75rem;">Ready?</span>
                <h2 style="font-size: clamp(2rem, 4vw, 3rem); font-style: italic; margin-bottom: 1.25rem;">Let's Transform Your Look</h2>
                <p style="color: rgba(255,255,255,0.6); font-size: 1.05rem; margin-bottom: 2.5rem; line-height: 1.7;">
                    Book online or click any service above to send Adayshia a detailed request — including your inspiration photos and add-on preferences.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                       style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 1rem 2.5rem; border-radius: 50px; font-weight: 700; font-size: 1rem; text-decoration: none;">
                        Book Online ↗
                    </a>
                    <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
                       style="display: inline-block; border: 1px solid rgba(255,255,255,0.25); color: white; padding: 1rem 2.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none;">
                        📸 @adejavuexperience
                    </a>
                </div>
            </div>
        </section>
    </div>
    `;
}

function renderAllServices() {
  injectSEO({
    title: 'Services | A Deja Vu Experience — Waxahachie, TX',
    description: 'Custom sew-ins, knotless braids, quick weaves, sleek styles, custom wigs & more. Book Adayshia at A Deja Vu Experience in Waxahachie, TX.',
  });

  const icons = CATEGORY_ICONS;

  return `
    <div style="background: #0d0008; min-height: 100vh;">
        <section style="
            background: linear-gradient(rgba(5,0,10,0.6), rgba(5,0,10,0.9)), url('/images/promo/adayshia-studio.jpg') center/cover;
            padding: 8rem 1.5rem 5rem;
            text-align: center;
            color: white;
        ">
            <div class="container" style="max-width: 700px;">
                <span style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-primary, #c9a84c); font-weight: 700;">The Menu</span>
                <h1 style="font-size: clamp(2.8rem, 5vw, 4.5rem); font-style: italic; margin: 0.75rem 0 1.25rem;">Services &amp; Pricing</h1>
                <p style="font-size: 1.15rem; opacity: 0.75; line-height: 1.7; max-width: 560px; margin: 0 auto 2.5rem;">
                    From protective styles to sleek finishes — Adayshia delivers precision and luxury in every install. Click any service to explore options.
                </p>
                <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                   style="display: inline-block; background: var(--c-rose, #b5617a); color: white; padding: 1rem 2.5rem; border-radius: 50px; font-weight: 700; text-decoration: none; font-size: 1rem;">
                    Book Your Appointment ↗
                </a>
            </div>
        </section>

        <section style="padding: 5rem 1.5rem; background: white;">
            <div class="container" style="max-width: 1100px;">
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 1.5rem;">
                    ${SERVICES.map(s => `
                    <a href="/services/${s.id}"
                       style="
                            display: block;
                            position: relative;
                            border-radius: 18px;
                            overflow: hidden;
                            aspect-ratio: 4/3;
                            text-decoration: none;
                            box-shadow: 0 8px 30px rgba(0,0,0,0.12);
                            transition: all 0.3s ease;
                       "
                       onmouseover="this.style.transform='translateY(-6px)'; this.style.boxShadow='0 20px 50px rgba(0,0,0,0.22)';"
                       onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 30px rgba(0,0,0,0.12)';">
                        <img src="${s.img}" alt="${s.name}" style="width:100%; height:100%; object-fit:cover; transition: transform 0.5s; display:block;"
                             onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'" />
                        <div style="position:absolute; inset:0; background: linear-gradient(to top, rgba(5,0,10,0.85) 0%, rgba(5,0,10,0.1) 60%); display:flex; flex-direction:column; justify-content:flex-end; padding:1.75rem;">
                            <div style="font-size: 1.5rem; margin-bottom:0.35rem;">${icons[s.id] || icons.default}</div>
                            <h3 style="color:white; margin:0 0 0.35rem; font-size:1.4rem; font-style:italic;">${s.name}</h3>
                            <p style="color:rgba(255,255,255,0.65); font-size:0.85rem; margin:0 0 0.75rem; line-height:1.5;">${s.subtitle}</p>
                            <div style="display:flex; align-items:center; justify-content:space-between;">
                                <span style="color:var(--c-primary, #c9a84c); font-weight:700; font-size:0.95rem;">
                                    From ${s.pricing[0]?.price || 'Consult'}
                                </span>
                                <span style="background:rgba(255,255,255,0.15); color:white; padding:0.3rem 0.85rem; border-radius:50px; font-size:0.75rem; font-weight:600; backdrop-filter:blur(4px);">
                                    View →
                                </span>
                            </div>
                        </div>
                    </a>`).join('')}
                </div>
            </div>
        </section>

        <section style="background: #0d0008; padding: 4rem 1.5rem; text-align: center; color: white;">
            <div class="container" style="max-width: 600px;">
                <p style="color: rgba(255,255,255,0.5); font-size: 0.9rem; line-height: 1.8; margin-bottom: 1.5rem;">
                    *All pricing listed is starting pricing. Final quote provided after consultation based on hair length, density, and selected add-ons.
                </p>
                <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
                   style="display:inline-block; background:var(--c-rose, #b5617a); color:white; padding:1rem 2.5rem; border-radius:50px; font-weight:700; text-decoration:none; font-size:0.95rem;">
                    Book Now ↗
                </a>
            </div>
        </section>
    </div>
    `;
}
