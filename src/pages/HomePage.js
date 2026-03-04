import { ServicePreviewCard } from '../components/ServicePreviewCard.js';
import { StylistCard } from '../components/StylistCard.js';
import { injectSEO } from '../seo.js';
import { SERVICES, TEAM } from '../data/db.js';
import { INSTAGRAM_POST_CONFIG, getInstagramProfileUrl, getInstagramReelsUrl, initInstagramFeed } from '../utils/instagramFeed.js';

export function HomePage() {
  injectSEO({
    title: 'A Deja Vu Experience | Waxahachie, TX Hair Stylist',
    description: 'Adayshia is your Waxahachie, TX hair stylist specializing in sew-ins, knotless braids, quick weaves, and high-glam protective styles. Home-based private suite.',
    schema: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "A Deja Vu Experience",
      "image": "https://www.instagram.com/adejavuexperience/",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Waxahachie",
        "addressRegion": "TX",
        "postalCode": "75165"
      },
      "telephone": "",
      "priceRange": "$$",
      "url": "https://adejavuexperience.as.me/schedule/7d7c90a0"
    }
  });

  // Render Instagram tiles HTML from config
  const igTiles = INSTAGRAM_POST_CONFIG.map((post, i) => `
    <a href="${post.url}" target="_blank" rel="noopener noreferrer" 
       class="ig-tile"
       style="animation: fadeIn 0.5s ease ${i * 0.08}s both;"
    >
      <img 
        src="${post.thumbnail}" 
        alt="${post.caption}"
        loading="lazy"
        onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, #3d1a2a, #1a0a0f)'"
      />
      <div class="ig-overlay">
        <div>
          <span style="color: white; font-size: 0.8rem; font-weight: 600; display: block; margin-bottom: 0.2rem;">📸 View on Instagram</span>
          <p style="color: rgba(255,255,255,0.8); font-size: 0.75rem; margin: 0; line-height: 1.4;">${post.caption}</p>
        </div>
      </div>
      ${post.isReel ? `<div class="ig-reel-badge">▶ REEL</div>` : ''}
    </a>
  `).join('');

  return `
    <div class="homepage">
      
      <!-- 1. Hero — Split layout -->
      <section class="hero-split section bg-sage-light">
        <div class="container grid grid-2">
          <div class="hero-content">
            <span class="overline">Waxahachie, TX · Private Suite</span>
            <h1 style="font-size: clamp(2.8rem, 5vw, 4.5rem); font-style: italic; line-height: 1.1; letter-spacing: -0.02em;">
              Every Look Crafted<br/>With Care.
            </h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85); font-style: italic; max-width: 540px; margin: 0 0 1.25rem 0; border-left: 4px solid var(--c-primary); padding-left: 1rem; background: rgba(255,255,255,0.07); backdrop-filter: blur(8px); border-radius: 0 8px 8px 0; padding-top: 0.75rem; padding-bottom: 0.75rem;">
              A Deja Vu Experience is a luxury home-based private suite in Waxahachie, TX — where professionalism meets creativity, and where your hair health always comes first.
            </p>
            <div class="btn-group">
              <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose);">Book Appointment</a>
              <a href="/services" class="btn btn-secondary">Explore Services</a>
            </div>
            <div style="margin-top: 1rem; font-size: 0.9rem; color: var(--c-charcoal-light);">
              📸 Follow us on 
              <a href="${getInstagramProfileUrl()}" target="_blank" rel="noopener noreferrer" style="color: var(--c-rose); font-weight: bold; text-decoration: none;">@adejavuexperience</a>
            </div>
          </div>
          <div class="hero-image-wrapper">
            <img src="/images/home/hero.jpg" alt="A Deja Vu Experience — Adayshia Hair Stylist Waxahachie TX" loading="lazy"
              onerror="this.src='https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80'" />
            <div style="position: absolute; bottom: 1.5rem; left: 1.5rem; background: white; border-radius: 12px; padding: 0.75rem 1rem; box-shadow: 0 4px 20px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 0.6rem;">
              <span style="font-size: 1.2rem;">💅</span>
              <div>
                <div style="font-size: 0.75rem; color: #888; font-weight: 500;">10+ Years Experience</div>
                <div style="font-size: 0.9rem; font-weight: 700; color: var(--c-charcoal);">Protective Style Specialist</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Trust Strip -->
      <section class="social-proof-strip">
        <div class="container proof-metrics">
          <div class="proof-item">
            <span style="color: var(--c-rose); font-size: 1.2rem;">🏠</span>
            <span>Home-Based Private Suite</span>
          </div>
          <div class="proof-item">
            <span style="color: var(--c-rose); font-size: 1.2rem;">📍</span>
            <span>Waxahachie, TX</span>
          </div>
          <div class="proof-item">
            <span style="color: var(--c-rose); font-size: 1.2rem;">💕</span>
            <span>10+ Years Expertise</span>
          </div>
          <div class="proof-item">
            <span style="color: var(--c-rose); font-size: 1.2rem;">🔒</span>
            <span>Appointment Only · By Booking</span>
          </div>
        </div>
      </section>

      <!-- 3. Our Specialties -->
      <section class="section" style="background-color: var(--c-sage-light); padding-top: var(--sp-12); padding-bottom: var(--sp-12);">
        <div class="container">
          <div class="text-center" style="max-width: 600px; margin: 0 auto 48px auto;">
            <span class="overline">Why Choose A Deja Vu Experience?</span>
            <h2 style="white-space: nowrap;">Where Every Client Feels Like A Queen</h2>
            <p>From protective styles to high-glam installs, every service is tailored to your lifestyle, hair health, and personal vibe.</p>
          </div>
          <div class="grid grid-3 gap-8 text-center">
            <div class="offer-card" style="background: white; padding: var(--sp-6); border-radius: var(--radius-lg); box-shadow: 0 4px 20px rgba(181,97,122,0.08);">
              <div style="font-size: 2rem; margin-bottom: 1rem;">🛡️</div>
              <h3 style="color: var(--c-rose); font-size: 1.4rem; margin-bottom: var(--sp-3);">Protective Styling</h3>
              <p style="font-size: 0.95rem;">Sew-ins, knotless braids, and installs that protect your natural hair while keeping you looking flawless. Your hair health is always the priority.</p>
            </div>
            <div class="offer-card" style="background: white; padding: var(--sp-6); border-radius: var(--radius-lg); box-shadow: 0 4px 20px rgba(181,97,122,0.08);">
              <div style="font-size: 2rem; margin-bottom: 1rem;">✨</div>
              <h3 style="color: var(--c-rose); font-size: 1.4rem; margin-bottom: var(--sp-3);">High-Glam Installs</h3>
              <p style="font-size: 0.95rem;">From Bombshell Curls to Vixen Sew-Ins — every look is a work of art. Adayshia brings 10+ years of expertise to every single client in the chair.</p>
            </div>
            <div class="offer-card" style="background: white; padding: var(--sp-6); border-radius: var(--radius-lg); box-shadow: 0 4px 20px rgba(181,97,122,0.08);">
              <div style="font-size: 2rem; margin-bottom: 1rem;">🏠</div>
              <h3 style="color: var(--c-rose); font-size: 1.4rem; margin-bottom: var(--sp-3);">Private Suite Experience</h3>
              <p style="font-size: 0.95rem;">Enjoy a one-on-one experience in a comfortable private setting. No salon chaos — just you, Adayshia, and a luxurious appointment made just for you.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Services Scroller -->
      <section class="section">
        <div class="container">
          <div class="text-center" style="max-width: 600px; margin: 0 auto 48px auto;">
            <span class="overline">Services & Styles</span>
            <h2>Your Look, Your Way</h2>
            <p>Sew-ins, quick weaves, braids, wigs, sleek styles, and more — all crafted to perfection in a private, comfortable suite.</p>
          </div>
          <div class="scroller-wrapper">
            <div class="scroller-track">
              ${[...SERVICES, ...SERVICES].map(s => `
                <div class="scroller-item">
                  ${ServicePreviewCard({ title: s.name, desc: s.subtitle, imageUrl: s.img, linkUrl: '/services/' + s.id, ctaText: 'View ' + s.name })}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="text-center" style="margin-top: var(--sp-8);">
             <a href="/services" class="btn btn-secondary">View All Services & Pricing</a>
          </div>
        </div>
      </section>

      <!-- 5. Feature Banner — The Deja Vu Experience -->
      <section class="section-sm">
        <div class="container">
          <div class="feature-banner">
            <div class="feature-banner-bg"></div>
            <div class="feature-banner-overlay" style="background: rgba(20,5,12,0.65);"></div>
            <div class="feature-banner-content">
              <span style="display: block; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 3px; color: var(--c-rose-mid); margin-bottom: 1rem; font-weight: 600;">Private Suite · Waxahachie, TX</span>
              <h2 style="font-style: italic; font-size: clamp(2rem, 4vw, 3rem); color: var(--c-primary);">The Deja Vu Experience</h2>
              <p class="text-lead" style="margin-bottom: 1.5rem; color: rgba(255,255,255,0.85);">Where every appointment feels like coming home. A space where you can relax, be yourself, and leave looking and feeling your absolute best.</p>
              <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn" style="background: var(--c-rose); color: white; border-radius: 30px; font-weight: 600; padding: 14px 32px;">Book Your Experience</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Meet Adayshia -->
      <section class="section">
        <div class="container">
          <div class="grid grid-2 gap-8 align-center">
            <div style="border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-lg); aspect-ratio: 4/5; max-height: 580px;">
              <img src="/images/team/adayshia.jpg" alt="Adayshia — A Deja Vu Experience Waxahachie TX"
                style="width: 100%; height: 100%; object-fit: cover;"
                onerror="this.src='https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&q=80'" />
            </div>
            <div>
              <span class="overline">Meet Your Stylist</span>
              <h2 style="font-style: italic;">Hey Beautiful, I'm Adayshia 💕</h2>
              <p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
                I'm so glad you're here. I'm Adayshia, the hands and heart behind <strong>A Deja Vu Experience</strong>. I've been in the hair industry for over 10 years, and I still fall in love with it every single day.
              </p>
              <p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
                From protective styling to high-glam installs, I specialize in looks that are not only beautiful — but tailored to your lifestyle, your hair health, and your personal vibe. Every client is my priority, every appointment is intentional.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem;">
                ${TEAM[0].specialties.split(', ').map(s => `
                  <span style="background: var(--c-rose-light); color: var(--c-rose); font-size: 0.8rem; font-weight: 600; padding: 0.35rem 0.8rem; border-radius: 20px; white-space: nowrap;">${s.trim()}</span>
                `).join('')}
              </div>
              <div class="btn-group">
                <a href="/about" class="btn btn-secondary">My Story</a>
                <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose);">Book With Me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Instagram Reels Scroller -->
      <section class="section" style="background: #080808; overflow: hidden; padding: var(--sp-12) 0;">
        <div class="container">
          <div class="text-center" style="max-width: 600px; margin: 0 auto 3rem auto;">
            <span class="overline" style="color: var(--c-primary);">Latest Work</span>
            <h2 style="color: white; font-style: italic;">Fresh From the Chair</h2>
            <p style="color: rgba(255,255,255,0.65); margin-bottom: 1.5rem;">Real results, real clients. Follow along for style inspo updated regularly on Instagram.</p>
            <a href="${getInstagramProfileUrl()}" target="_blank" rel="noopener noreferrer"
               style="display: inline-flex; align-items: center; gap: 0.5rem; background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045); color: white; font-weight: 700; padding: 0.75rem 1.75rem; border-radius: 30px; text-decoration: none; font-size: 0.95rem;">
              📸 Follow @adejavuexperience
            </a>
          </div>
        </div>

        <!-- Scrolling reel strip -->
        <div style="position: relative; overflow: hidden; width: 100%;">
          <div id="ig-reel-scroller" style="display: flex; gap: 1rem; width: max-content; animation: igScrollLeft 40s linear infinite; padding: 0 1rem;">
            ${[...INSTAGRAM_POST_CONFIG, ...INSTAGRAM_POST_CONFIG].map((post, i) => `
              <a href="${post.url}" target="_blank" rel="noopener noreferrer"
                 style="flex-shrink: 0; width: 260px; height: 340px; border-radius: 16px; overflow: hidden; position: relative; display: block; box-shadow: 0 8px 30px rgba(0,0,0,0.5);"
                 onmouseover="this.parentElement.style.animationPlayState='paused'" onmouseout="this.parentElement.style.animationPlayState='running'"
              >
                <img src="${post.thumbnail}" alt="${post.caption}" loading="lazy"
                     style="width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s;"
                     onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"
                     onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg,#3d1a2a,#1a0a0f)'"
                />
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%); pointer-events: none;"></div>
                ${post.isReel ? '<div style="position: absolute; top: 0.75rem; left: 0.75rem; background: rgba(0,0,0,0.65); color: white; font-size: 0.7rem; font-weight: 700; padding: 0.3rem 0.7rem; border-radius: 20px; letter-spacing: 1px;">▶ REEL</div>' : ''}
                <div style="position: absolute; bottom: 1rem; left: 1rem; right: 1rem;">
                  <p style="color: rgba(255,255,255,0.85); font-size: 0.78rem; margin: 0; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${post.caption}</p>
                </div>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="text-center" style="margin-top: 2.5rem;">
          <a href="${getInstagramReelsUrl()}" target="_blank" rel="noopener noreferrer"
             style="display: inline-flex; align-items: center; gap: 0.5rem; border: 1px solid rgba(212,175,55,0.4); color: var(--c-primary); font-weight: 600; padding: 0.75rem 1.75rem; border-radius: 30px; text-decoration: none; font-size: 0.95rem; transition: all 0.2s;"
             onmouseover="this.style.borderColor='var(--c-primary)'; this.style.background='rgba(212,175,55,0.08)'" onmouseout="this.style.borderColor='rgba(212,175,55,0.4)'; this.style.background='transparent'">
            ▶ Watch All Reels &amp; Transformations ↗
          </a>
        </div>

        <style>
          @keyframes igScrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 0.5rem)); }
          }
        </style>
      </section>

      <!-- 7b. Promo Gallery — Stylist Work Showcase -->
      <section class="section" style="background: var(--c-bg); padding: var(--sp-12) 0;">
        <div class="container">
          <div class="text-center" style="max-width: 600px; margin: 0 auto 3rem auto;">
            <span class="overline" style="color: var(--c-primary);">The Craft</span>
            <h2 style="color: white; font-style: italic;">Adayshia’s Work Speaks&nbsp;for Itself</h2>
            <p style="color: rgba(255,255,255,0.65);">Every look is intentional. Every client leaves with confidence.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
            <div style="grid-row: span 2; border-radius: 16px; overflow: hidden; box-shadow: 0 12px 40px rgba(0,0,0,0.5);">
              <img src="/images/promo/adayshia-studio.jpg" alt="Adayshia in her luxury private suite" style="width:100%; height:100%; object-fit: cover; transition: transform 0.6s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div style="border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; box-shadow: 0 8px 24px rgba(0,0,0,0.4);">
              <img src="/images/promo/adayshia-sew-in.jpg" alt="Sew-in weave by Adayshia" style="width:100%; height:100%; object-fit: cover; transition: transform 0.6s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div style="border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; box-shadow: 0 8px 24px rgba(0,0,0,0.4);">
              <img src="/images/promo/adayshia-braids.jpg" alt="Knotless braids by Adayshia" style="width:100%; height:100%; object-fit: cover; transition: transform 0.6s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div style="border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; box-shadow: 0 8px 24px rgba(0,0,0,0.4);">
              <img src="/images/promo/adayshia-quickweave.jpg" alt="Quick weave by Adayshia" style="width:100%; height:100%; object-fit: cover; transition: transform 0.6s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div style="border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; box-shadow: 0 8px 24px rgba(0,0,0,0.4);">
              <img src="/images/promo/adayshia-sleek.jpg" alt="Sleek style by Adayshia" style="width:100%; height:100%; object-fit: cover; transition: transform 0.6s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
          </div>
          <div class="text-center" style="margin-top: 2.5rem;">
            <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer"
               class="btn btn-primary" style="font-size: 1rem; padding: 1rem 2.5rem; border-radius: 30px;">
              Book Your Transformation ↗
            </a>
          </div>
        </div>
      </section>

      <!-- 8. Appointment Prep Info -->
      <section class="section" style="background: var(--c-sage-light);">
        <div class="container">
          <div class="text-center" style="max-width: 600px; margin: 0 auto 3rem auto;">
            <span class="overline">Before You Come In</span>
            <h2>Appointment Prep Guide</h2>
            <p>To ensure the best experience and most accurate pricing, here's what you need to know before booking.</p>
          </div>
          <div class="grid grid-3 gap-8">
            ${[
      { icon: '🚿', title: 'Come Washed & Dry', body: 'Please arrive with hair fully washed and completely dry unless otherwise specified. Wet or unprepped hair may require rescheduling.' },
      { icon: '💇', title: 'Bring Your Own Hair', body: 'Extensions are not provided. Purchase your bundles, closures, or frontals in advance. Adayshia can guide you on quantity and type.' },
      { icon: '📍', title: 'Address Sent Day Before', body: 'You\'ll receive your appointment address via text the day before. We\'re located in Waxahachie, TX in a comfortable, private home suite.' }
    ].map(item => `
              <div style="background: white; padding: 2rem; border-radius: var(--radius-lg); box-shadow: 0 4px 20px rgba(181,97,122,0.06); text-align: center;">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">${item.icon}</div>
                <h3 style="font-size: 1.2rem; color: var(--c-rose); margin-bottom: 0.75rem;">${item.title}</h3>
                <p style="font-size: 0.95rem; color: var(--c-charcoal-light); margin: 0;">${item.body}</p>
              </div>
            `).join('')}
          </div>
          <div class="text-center" style="margin-top: 3rem;">
            <a href="/policies-faq" class="btn btn-secondary" style="border-color: var(--c-rose); color: var(--c-rose);">Read All Policies & FAQ</a>
          </div>
        </div>
      </section>

      <!-- 9. Footer CTA -->
      <section class="section bg-charcoal text-center" style="margin-bottom: -96px; padding-bottom: 128px;">
        <div class="container" style="max-width: 600px;">
          <h2 style="color: white; font-style: italic;">Ready for Your Glow Up?</h2>
          <p style="color: rgba(255,255,255,0.8); margin-bottom: 32px;">Book your appointment online in minutes — no phone calls needed.</p>
          <div class="btn-group" style="justify-content: center;">
            <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose); font-size: 1.1rem; padding: 16px 36px; border-radius: 30px;">Book Now ↗</a>
            <a href="${getInstagramProfileUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-instagram">Follow Us on Instagram</a>
          </div>
        </div>
      </section>

    </div>

    <!-- Bookmark Popup -->
    <div id="bookmark-popup" style="transform: translateY(150%); transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); position: fixed; bottom: 2rem; right: 2rem; background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 8px 30px rgba(0,0,0,0.15); z-index: 9998; width: 320px; border-left: 4px solid var(--c-rose);">
        <button onclick="document.getElementById('bookmark-popup').style.transform='translateY(150%)'; localStorage.setItem('adeja_bookmarked', 'true');" style="position: absolute; top: 0.5rem; right: 0.5rem; background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #aaa;">&times;</button>
        <h4 style="margin: 0 0 0.5rem; color: var(--c-charcoal); font-size: 1.1rem;">🔖 Don't lose us!</h4>
        <p style="margin: 0; font-size: 0.85rem; color: #666; line-height: 1.5;">Press <strong>Ctrl+D</strong> (or <strong>Cmd+D</strong> on Mac) to save A Deja Vu Experience to your favorites.</p>
    </div>

    <script>
        // Show bookmark popup after 12 seconds
        setTimeout(() => {
            const hasSeenBookmark = localStorage.getItem('adeja_bookmarked');
            if (!hasSeenBookmark) {
                const popup = document.getElementById('bookmark-popup');
                if (popup) {
                    popup.style.transform = 'translateY(0)';
                    setTimeout(() => {
                        popup.style.transform = 'translateY(150%)';
                        localStorage.setItem('adeja_bookmarked', 'true');
                    }, 15000);
                }
            }
        }, 12000);
    </script>
  `;
}
