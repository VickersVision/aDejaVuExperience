import { injectSEO } from '../seo.js';

export function AboutPage() {
    injectSEO({
        title: 'About Adayshia | A Deja Vu Experience | Waxahachie TX',
        description: 'Meet Adayshia, the 10+ year hair industry veteran and owner of A Deja Vu Experience in Waxahachie, TX. Protective styles, high-glam installs, and passionate artistry.',
    });

    return `
        <div class="page-transition">
            <header class="page-hero bg-sage-light text-center" style="padding: 5rem 1rem 4rem;">
                <div class="container" style="max-width: 700px; margin: 0 auto;">
                    <span class="overline">Waxahachie, TX · Home-Based Private Suite</span>
                    <h1 style="font-style: italic;">Meet Adayshia</h1>
                    <p style="font-size: 1.15rem; color: var(--c-charcoal-light); font-style: italic; max-width: 600px; margin: 0 auto 1.5rem; text-align: center;">
                        "Hey beautiful — I'm so glad you're here."
                    </p>
                </div>
            </header>

            <!-- Story Section -->
            <section class="section container">
                <div class="grid grid-2" style="align-items: center; gap: var(--sp-8);">
                    <div style="border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-lg); aspect-ratio: 4/5; max-height: 560px;">
                        <img src="/images/team/adayshia.jpg" alt="Adayshia — A Deja Vu Experience" 
                             style="width: 100%; height: 100%; object-fit: cover;"
                             onerror="this.src='https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&q=80'" />
                    </div>
                    <div>
                        <span class="overline">My Story</span>
                        <h2 style="font-style: italic;">The Hands & Heart Behind the Experience</h2>
                        <p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
                            I'm Adayshia — the founder, stylist, and heart of <strong>A Deja Vu Experience</strong>. I've been in the hair industry for over 10 years, and what started as a passion has grown into a calling. I still fall in love with it every single day.
                        </p>
                        <p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
                            Whether you're a first-time client or a returning beauty, I want to welcome you to a space where <strong>professionalism meets creativity</strong>. From protective styling to high-glam installs, I specialize in looks that are not only beautiful — but tailored to your lifestyle, hair health, and personal vibe.
                        </p>
                        <p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 2rem;">
                            My private suite in Waxahachie, TX is a place where you can relax, be yourself, and leave looking and feeling your absolute best. Every appointment is one-on-one, intentional, and made just for you.
                        </p>
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose); border-radius: 30px;">Book With Me ↗</a>
                            <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" class="btn btn-instagram" style="border-radius: 30px;">📸 Follow My Work</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Values Section -->
            <section class="section bg-sage-light">
                <div class="container text-center">
                    <span class="overline">My Promise to Every Client</span>
                    <h2 style="font-style: italic;">What You Can Expect</h2>
                    <div class="grid grid-3" style="gap: var(--sp-4); margin-top: 3rem;">
                        <div class="card" style="text-align: left; padding: 2rem;">
                            <div style="font-size: 2rem; margin-bottom: 1rem;">💕</div>
                            <h3 style="font-size: 1.2rem; color: var(--c-rose); margin-bottom: 0.75rem;">Hair Health First</h3>
                            <p style="font-size: 0.95rem; margin: 0;">Every style I create is designed with your natural hair health in mind. Protective styles are truly protective here — not damaging.</p>
                        </div>
                        <div class="card" style="text-align: left; padding: 2rem;">
                            <div style="font-size: 2rem; margin-bottom: 1rem;">🏠</div>
                            <h3 style="font-size: 1.2rem; color: var(--c-rose); margin-bottom: 0.75rem;">Private & Personal</h3>
                            <p style="font-size: 0.95rem; margin: 0;">My home-based private suite means the whole appointment is one-on-one. No waiting, no noise — just you, me, and your new look.</p>
                        </div>
                        <div class="card" style="text-align: left; padding: 2rem;">
                            <div style="font-size: 2rem; margin-bottom: 1rem;">✨</div>
                            <h3 style="font-size: 1.2rem; color: var(--c-rose); margin-bottom: 0.75rem;">Tailored to You</h3>
                            <p style="font-size: 0.95rem; margin: 0;">I take the time to understand your lifestyle, your goals, and your hair before I ever touch a needle or section a braid. Your result is uniquely yours.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Booking CTA Banner -->
            <section style="background: var(--c-charcoal); padding: 5rem 2rem; text-align: center;">
                <div class="container" style="max-width: 700px;">
                    <h2 style="color: white; margin-bottom: 1rem; font-style: italic;">Ready for Your Deja Vu Moment?</h2>
                    <p style="color: rgba(255,255,255,0.75); font-size: 1.1rem; margin-bottom: 2.5rem; max-width: 500px; margin-left: auto; margin-right: auto;">Whether it's a sew-in, braids, a quick weave, or a sleek look — Adayshia is ready. Book online in minutes.</p>
                    <div style="display: flex; gap: 1.25rem; justify-content: center; flex-wrap: wrap;">
                        <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" 
                           style="background: var(--c-rose); color: white; padding: 1rem 2.5rem; border-radius: 30px; font-weight: 700; text-decoration: none; font-size: 1rem;">📅 Book Appointment ↗</a>
                        <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
                           style="background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045); color: white; padding: 1rem 2rem; border-radius: 30px; font-weight: 700; text-decoration: none; border: none; font-size: 1rem;">📸 See My Work</a>
                    </div>
                </div>
            </section>
        </div>
    `;
}
