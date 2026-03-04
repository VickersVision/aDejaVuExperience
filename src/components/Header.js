export function Header() {
  return `
    <!-- Announcement Bar -->
    <div style="background: linear-gradient(135deg, var(--c-rose-dark), var(--c-rose)); color: white; text-align: center; padding: 0.55rem 1rem; font-size: 0.85rem; letter-spacing: 0.5px;">
      💕 Home-Based Private Suite · Waxahachie, TX · 
      <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer" style="color: rgba(255,255,255,0.9); text-decoration: underline; font-weight: bold; margin-left: 0.25rem;">Follow @adejavuexperience for inspo ↗</a>
    </div>
    <header class="header">
      <div class="container header-wrapper">
        <a href="/" class="logo" style="font-family: var(--font-serif); font-style: italic; color: var(--c-rose);">A Deja Vu Experience</a>
        <nav>
          <ul class="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/the-team">Meet Adayshia</a></li>
            <li><a href="/shop">Hair Care</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
        <div class="header-cta">
          <a href="https://adejavuexperience.as.me/schedule/7d7c90a0" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--c-rose); border-color: var(--c-rose); border-radius: 30px; font-weight: 700;">Book Now</a>
        </div>
      </div>
    </header>
  `;
}
