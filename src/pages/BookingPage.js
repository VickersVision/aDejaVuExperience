import { injectSEO } from '../seo.js';
import { TEAM } from '../data/db.js';

export function BookingPage() {
    injectSEO({
        title: 'Book an Appointment | A Deja Vu Experience',
        description: 'Schedule your next sew-in, quick weave, knotless braids, wig install, or sleek style with Adayshia in Waxahachie, TX.',
        schema: {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Book an Appointment",
            "provider": {
                "@type": "LocalBusiness",
                "name": "A Deja Vu Experience"
            }
        }
    });

    return `
    <div class="booking-page bg-sage-light" style="min-height: 100vh; padding-top: 4rem; padding-bottom: 6rem;">
        <div class="container">
            <div class="text-center" style="margin-bottom: 3rem;">
                <span class="overline">Waxahachie, TX · Private Suite</span>
                <h1 style="font-size: 3rem; margin-bottom: 1rem; font-style: italic;">Book Your Experience</h1>
                <p style="font-size: 1.2rem; color: var(--c-charcoal-light); max-width: 600px; margin: 0 auto;">
                    Can't wait to have you in the chair! All bookings go through Acuity — pick your service and choose a time that works for you.
                </p>
            </div>

            <!-- Booking Layout -->
            <div class="grid grid-2 gap-8 align-start" style="margin-bottom: 6rem;">
                
                <!-- Left: Stylist Panel -->
                <div class="inspiration-panel" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(181,97,122,0.1);">
                    <div style="background: linear-gradient(135deg, var(--c-rose-light), var(--c-rose-mid)); display: flex; align-items: center; justify-content: center; overflow: hidden; height: 360px;">
                        <img 
                            src="${TEAM[0].img}" 
                            alt="${TEAM[0].name}" 
                            style="width: 100%; height: 100%; object-fit: contain; object-position: top; display: block;"
                            onerror="this.src='https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&q=80'"
                        />
                    </div>
                    <div style="padding: 2.5rem;">
                        <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: var(--c-rose); font-weight: bold; display: block; margin-bottom: 1rem;">Your Stylist</span>
                        <h2 style="font-size: 2rem; margin-bottom: 1rem; line-height: 1.2; font-style: italic;">Book with Adayshia</h2>
                        <p style="font-size: 1.05rem; color: #666; margin-bottom: 2rem; line-height: 1.6;">
                            ${TEAM[0].bio.split('.')[0]}. ${TEAM[0].bio.split('.')[1] || ''}.
                        </p>
                        <div style="border-top: 1px solid var(--c-border); padding-top: 1.5rem;">
                            <strong style="display: block; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 0.75rem;">Services Offered</strong>
                            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                                ${TEAM[0].specialties.split(', ').map(s => `
                                    <span style="background: var(--c-rose-light); color: var(--c-rose); font-size: 0.8rem; font-weight: 600; padding: 0.3rem 0.75rem; border-radius: 20px; white-space: nowrap;">${s.trim()}</span>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Prep Reminder -->
                        <div style="margin-top: 2rem; background: var(--c-rose-light); border-radius: 8px; padding: 1.25rem; border-left: 4px solid var(--c-rose);">
                            <strong style="font-size: 0.9rem; color: var(--c-rose); display: block; margin-bottom: 0.5rem;">📋 Appointment Prep</strong>
                            <ul style="list-style: disc; padding-left: 1.1rem; line-height: 1.8; font-size: 0.85rem; color: var(--c-charcoal-light); margin: 0;">
                                <li>Come washed &amp; completely dry</li>
                                <li>Bring your own hair extensions</li>
                                <li>Select add-ons when booking (curls, boho, etc.)</li>
                                <li>Address sent day before via text</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Right: Acuity Embed -->
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(181,97,122,0.1);">
                    <div style="background: linear-gradient(135deg, var(--c-rose), var(--c-rose-dark)); padding: 1.5rem 2rem;">
                        <h3 style="color: white; margin: 0; font-size: 1.3rem; font-style: italic;">Select Your Service</h3>
                        <p style="color: rgba(255,255,255,0.8); margin: 0.25rem 0 0; font-size: 0.9rem;">Powered by Acuity Scheduling</p>
                    </div>
                    <div style="padding: 0;">
                        <iframe 
                            src="https://adejavuexperience.as.me/schedule/7d7c90a0?embed=true" 
                            width="100%" 
                            height="700"
                            frameborder="0"
                            title="Book an Appointment — A Deja Vu Experience"
                            allow="payment"
                            style="display: block; border: none;"
                        ></iframe>
                    </div>
                    <!-- Fallback button if embed doesn't load -->
                    <div style="padding: 1.5rem; border-top: 1px solid var(--c-border); text-align: center; background: var(--c-alabaster);">
                        <p style="font-size: 0.9rem; color: #888; margin-bottom: 1rem;">Prefer to open in a new tab?</p>
                        <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose); border-radius: 30px;">
                            Open Full Booking Page ↗
                        </a>
                    </div>
                </div>
            </div>

            <!-- Service Summary Cards Below -->
            <div class="text-center" style="max-width: 600px; margin: 0 auto 3rem;">
                <span class="overline">What Can I Book?</span>
                <h2 style="font-style: italic;">All Services at a Glance</h2>
            </div>
            <div class="grid grid-3 gap-8">
                ${[
            { emoji: '💆', name: 'Sew Ins', desc: 'Partial, Full, Vixen — protective and glamorous', price: 'From $150' },
            { emoji: '🔗', name: 'Knotless Braids', desc: 'Small, medium, or large — gentle on your edges', price: 'From $130' },
            { emoji: '⚡', name: 'Quick Weaves', desc: 'Bombshell Curls, Pin Curls, Traditional & Bob', price: 'From $45' },
            { emoji: '💁', name: 'Sleek Styles', desc: 'Sleek ponytails and buns for any occasion', price: 'From $65' },
            { emoji: '👑', name: 'Wigs', desc: 'Installs (glue-free or adhesive) & custom builds', price: 'From $75' },
            { emoji: '🧒', name: 'Kids Styles', desc: 'Gentle styling for little ones ages 4-9', price: 'From $35' }
        ].map(s => `
                    <div style="background: white; border-radius: var(--radius-lg); padding: 1.75rem; box-shadow: 0 4px 20px rgba(181,97,122,0.07); border: 1px solid var(--c-border); text-align: center; transition: transform 0.3s ease;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
                        <div style="font-size: 2rem; margin-bottom: 0.75rem;">${s.emoji}</div>
                        <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--c-charcoal);">${s.name}</h3>
                        <p style="font-size: 0.85rem; color: #888; margin-bottom: 0.75rem;">${s.desc}</p>
                        <span style="display: inline-block; background: var(--c-rose-light); color: var(--c-rose); font-size: 0.8rem; font-weight: 700; padding: 0.3rem 0.75rem; border-radius: 20px;">${s.price}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    </div>
    `;
}
