import { injectSEO } from '../seo.js';

const REVIEWS = [
    {
        author: 'Tanisha B.',
        rating: 5,
        date: '2 weeks ago',
        text: 'Adayshia is EVERYTHING! My sew-in came out so flawless. She took her time, listened to exactly what I wanted, and delivered. This is my forever stylist!',
        avatar: 'T'
    },
    {
        author: 'Kiara M.',
        rating: 5,
        date: '1 month ago',
        text: 'I literally drove 45 minutes to get here and it was SO worth it. My knotless braids are perfection. No tension, no pain, just beautiful. Book her NOW!',
        avatar: 'K'
    },
    {
        author: 'Destiny R.',
        rating: 5,
        date: '3 weeks ago',
        text: 'The private suite vibe is everything. It felt so personal and luxurious. And the Bombshell Curls she did??? I got compliments all week. Already rebooked!',
        avatar: 'D'
    },
    {
        author: 'Amara J.',
        rating: 5,
        date: '1 month ago',
        text: 'She is incredibly talented and professional. My wig install was film-ready. I\'ve been to many stylists and Adayshia is by far the most detail-oriented.',
        avatar: 'A'
    },
    {
        author: 'Breonna L.',
        rating: 5,
        date: '2 months ago',
        text: 'First time client and I was so nervous but Adayshia made me feel so welcome. She explained everything and my hair health was clearly her priority. Love this woman!',
        avatar: 'B'
    },
    {
        author: 'Jade C.',
        rating: 5,
        date: '3 months ago',
        text: 'My quick weave came out SO clean. She blended it perfectly with my edges and it lasted weeks. The private suite is cozy too — I felt like I was at a spa!',
        avatar: 'J'
    }
];

function ReviewCard({ author, rating, date, text, avatar }) {
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    return `
    <div class="scroller-item" style="background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 4px 20px rgba(181,97,122,0.07); display: flex; flex-direction: column; gap: 1rem; border: 1px solid var(--c-border); transition: transform 0.3s ease; cursor: default; height: 100%; min-height: 200px;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="display: flex; align-items: center; gap: 1rem;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--c-rose), var(--c-rose-dark)); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: bold; flex-shrink: 0;">${avatar}</div>
            <div>
                <strong style="display: block; font-size: 1rem;">${author}</strong>
                <span style="font-size: 0.8rem; color: #888;">${date}</span>
            </div>
            <div style="margin-left: auto;">
                <span style="color: #f4b400; font-size: 1.1rem; letter-spacing: 1px;">${stars}</span>
            </div>
        </div>
        <p style="font-size: 0.95rem; color: #555; line-height: 1.7; margin: 0; font-style: italic;">"${text}"</p>
    </div>
    `;
}

export function ContactPage() {
    injectSEO({
        title: 'Contact & Info | A Deja Vu Experience | Waxahachie, TX',
        description: 'Contact A Deja Vu Experience in Waxahachie, TX. Book with Adayshia — your home-based private suite hair stylist specializing in sew-ins, braids, and more.',
        schema: {
            "@context": "https://schema.org",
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
    });

    return `
    <div class="contact-page">

        <!-- Page Header -->
        <section style="background: var(--c-sage-light); padding: 5rem 1rem 4rem; text-align: center;">
            <div class="container" style="max-width: 700px; margin: 0 auto;">
                <span style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose); font-weight: bold;">Waxahachie, TX</span>
                <h1 style="font-size: clamp(2.5rem, 5vw, 4rem); margin: 1rem 0; font-style: italic;">Get In Touch</h1>
                <p style="font-size: 1.15rem; color: var(--c-charcoal-light); max-width: 500px; margin: 0 auto;">
                    Have questions or want to connect before booking? Reach out on Instagram or book directly below.
                </p>
            </div>
        </section>

        <!-- Contact Info + Map Split -->
        <section class="section container">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start;">
                
                <!-- Map — Waxahachie TX general area (address sent day of) -->
                <div class="contact-map-wrapper" style="border-radius: 12px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1); width: 100%;">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107066.65937!2d-96.9375!3d32.3835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e848a52c73e73%3A0x35e9b08e4b88d7de!2sWaxahachie%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000"
                        width="100%"
                        height="460"
                        style="border:0; display: block;"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        title="A Deja Vu Experience Location — Waxahachie TX">
                    </iframe>
                </div>

                <!-- Contact Details -->
                <div style="display: flex; flex-direction: column; gap: 2rem;">
                    <div>
                        <h2 style="font-size: 2rem; margin-bottom: 1.5rem; font-style: italic;">Let's Connect</h2>
                        
                        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                            <div style="display: flex; gap: 1rem; align-items: flex-start;">
                                <span style="font-size: 1.4rem; width: 28px; text-align: center; flex-shrink: 0;">📍</span>
                                <div>
                                    <strong style="display: block; margin-bottom: 0.2rem;">Location</strong>
                                    <p style="margin: 0; color: var(--c-charcoal-light); line-height: 1.5;">
                                        Home-Based Private Suite<br/>
                                        <strong>Waxahachie, TX 75165</strong><br/>
                                        <span style="font-size: 0.85rem; color: #888; font-style: italic;">Exact address sent day before appointment</span>
                                    </p>
                                </div>
                            </div>

                            <div style="display: flex; gap: 1rem; align-items: flex-start;">
                                <span style="font-size: 1.4rem; width: 28px; text-align: center; flex-shrink: 0;">📸</span>
                                <div>
                                    <strong style="display: block; margin-bottom: 0.2rem;">Instagram (Best Way to Reach Us)</strong>
                                    <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" style="color: var(--c-rose); text-decoration: none; font-weight: bold; font-size: 1.05rem;">@adejavuexperience</a>
                                </div>
                            </div>

                            <div style="display: flex; gap: 1rem; align-items: flex-start;">
                                <span style="font-size: 1.4rem; width: 28px; text-align: center; flex-shrink: 0;">🕐</span>
                                <div>
                                    <strong style="display: block; margin-bottom: 0.5rem;">Availability</strong>
                                    <p style="font-size: 0.9rem; color: var(--c-charcoal-light); margin: 0; line-height: 1.7;">
                                        By appointment only. Hours vary — check the online booking calendar for real-time availability.<br/>
                                        <span style="font-style: italic; font-size: 0.85rem; color: #888;">Select add-ons (curls, boho hair, etc.) when booking for accurate pricing.</span>
                                    </p>
                                </div>
                            </div>

                            <div style="display: flex; gap: 1rem; align-items: flex-start;">
                                <span style="font-size: 1.4rem; width: 28px; text-align: center; flex-shrink: 0;">💳</span>
                                <div>
                                    <strong style="display: block; margin-bottom: 0.2rem;">Payment Methods</strong>
                                    <p style="margin: 0; color: var(--c-charcoal-light);">Cash App · Zelle · Apple Pay · Cash</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="text-align: center; border-radius: 30px; padding: 1rem; background: var(--c-rose); border-color: var(--c-rose); font-weight: bold;">Book an Appointment ↗</a>
                        <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" class="btn btn-instagram" style="text-align: center; border-radius: 30px; padding: 0.9rem; font-size: 0.9rem;">📸 Message on Instagram ↗</a>
                    </div>

                    <!-- Appointment Prep Reminder -->
                    <div style="background: var(--c-rose-light); border-left: 4px solid var(--c-rose); border-radius: 8px; padding: 1.25rem 1.5rem;">
                        <strong style="display: block; margin-bottom: 0.5rem; color: var(--c-rose);">📋 Before Your Appointment</strong>
                        <ul style="list-style: disc; padding-left: 1.25rem; line-height: 1.8; font-size: 0.9rem; color: var(--c-charcoal-light); margin: 0;">
                            <li>Come with hair <strong>washed &amp; fully dry</strong></li>
                            <li>Bring all extension hair (not provided)</li>
                            <li>Confirmation &amp; address sent via text</li>
                            <li>Food, drinks &amp; working laptops welcome</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Client Reviews Section -->
        <section style="background: #fafafa; padding: 6rem 1rem;">
            <div class="container">
                <div class="text-center" style="margin-bottom: 4rem;">
                    <span style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose); font-weight: bold;">From Our Clients</span>
                    <h2 style="font-size: clamp(2rem, 4vw, 3rem); margin: 1rem 0; font-style: italic;">What The Girls Are Saying</h2>
                    <div style="display: inline-flex; align-items: center; gap: 0.75rem; margin-top: 0.5rem; background: white; padding: 0.75rem 1.5rem; border-radius: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">
                        <span style="color: #f4b400; font-size: 1.2rem; letter-spacing: 2px;">★★★★★</span>
                        <span style="color: #444; font-size: 1rem; font-weight: bold;">5-Star Rated</span>
                    </div>
                </div>
                <div class="scroller-wrapper" style="margin-top: 2rem;">
                  <div class="scroller-track">
                    ${REVIEWS.map(r => ReviewCard(r)).join('')}
                    ${REVIEWS.map(r => ReviewCard(r)).join('')}
                  </div>
                </div>

                <div class="text-center" style="margin-top: 3rem;">
                    <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" class="btn btn-instagram" style="display: inline-flex; align-items: center; gap: 0.5rem; border-radius: 30px; padding: 0.9rem 1.75rem;">
                        📸 See All Client Results on Instagram ↗
                    </a>
                </div>
            </div>
        </section>

    </div>
    `;
}
