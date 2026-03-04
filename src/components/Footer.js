export function Footer() {
  return `
    <!-- Instagram CTA Strip -->
    <div style="background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045); color: white; padding: 2.5rem 1rem;">
      <div class="container" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem; max-width: 900px; margin: 0 auto;">
        <div>
          <strong style="display: block; font-size: 1.1rem; margin-bottom: 0.35rem; color: white;">📸 See Every Look Before You Book</strong>
          <p style="font-size: 0.9rem; color: rgba(255,255,255,0.9); margin: 0; line-height: 1.5;">Follow @adejavuexperience on Instagram for real results, videos, and style inspo.</p>
        </div>
        <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" 
           style="white-space: nowrap; background: white; color: #833ab4; font-weight: bold; padding: 0.75rem 1.75rem; border-radius: 30px; text-decoration: none; font-size: 0.95rem; flex-shrink: 0; transition: opacity 0.2s;"
           onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
          Follow on Instagram ↗
        </a>
      </div>
    </div>

    <footer class="footer">
      <div class="container grid grid-4">
        <div>
          <h3 class="logo" style="margin-bottom: var(--sp-3); color: white; font-style: italic; color: var(--c-rose-mid);">A Deja Vu Experience</h3>
          <p style="font-size: 0.9rem; margin-bottom: var(--sp-4); line-height: 1.7;">
            A luxury home-based private suite in Waxahachie, TX where professionalism meets creativity. Every appointment is crafted with care by Adayshia, 10+ year hair industry veteran.
          </p>
          <div style="display: flex; gap: 16px;">
            <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: bold; color: var(--c-rose-mid);">Instagram</a>
            <a href="https://www.instagram.com/adejavuexperience/reels/" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: bold; color: var(--c-rose-mid);">Reels</a>
          </div>
        </div>
        
        <div>
          <h4 style="margin-bottom: 16px; color: white;">Contact</h4>
          <p style="font-size: 0.95rem; margin-bottom: 8px; color: rgba(255,255,255,0.7);">
            Home-Based Private Suite<br/>
            Waxahachie, TX 75165
          </p>
          <p style="font-size: 0.9rem; margin-bottom: 8px; color: rgba(255,255,255,0.7); font-style: italic;">Address sent day before appointment</p>
          <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" style="color: var(--c-rose-mid); font-weight: 600; font-size: 0.95rem; display: block;">📸 DM on Instagram</a>
        </div>

        <div>
          <h4 style="margin-bottom: 16px; color: white;">Availability</h4>
          <p style="font-size: 0.9rem; color: rgba(255,255,255,0.7); margin-bottom: 0.5rem;">By appointment only. Check the online booking calendar for real-time availability.</p>
          <p style="font-size: 0.85rem; color: rgba(255,255,255,0.5); font-style: italic;">Select all add-ons when booking for accurate pricing & timing.</p>
        </div>
        
        <div>
          <h4 style="margin-bottom: 16px; color: white;">Quick Links</h4>
          <ul style="display: flex; flex-direction: column; gap: 12px; list-style: none; padding: 0;">
            <li><a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 10px 16px; font-size: 0.9rem; background: var(--c-rose); border-color: var(--c-rose); border-radius: 30px; text-align: center;">Book Appointment ↗</a></li>
            <li><a href="/contact" style="color: var(--c-rose-mid); font-weight: bold;">Contact →</a></li>
            <li><a href="/services" style="color: rgba(255,255,255,0.7);">All Services</a></li>
            <li><a href="/the-team" style="color: rgba(255,255,255,0.7);">Meet Adayshia</a></li>
            <li><a href="/blog" style="color: rgba(255,255,255,0.7);">Hair Care Blog</a></li>
            <li><a href="/policies-faq" style="color: rgba(255,255,255,0.7);">Policies & FAQ</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} A Deja Vu Experience. All rights reserved. · Waxahachie, TX</p>
      </div>
    </footer>
  `;
}
