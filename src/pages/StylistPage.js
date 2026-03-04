import { TEAM } from '../data/db.js';

export function StylistPage({ slug }) {
  // Find the requested stylist, fallback to Debby if not found
  let stylistData = TEAM.find(s => s.id === slug);
  if (!stylistData) {
    stylistData = TEAM[0]; // Default to owner
  }

  return `
    <div class="stylist-detail-page">
      <!-- 1. Stylist Hero -->
      <section class="section container">
        <div class="grid grid-2 align-center">
          <div class="stylist-hero-img rounded" style="overflow:hidden;">
            <img src="${stylistData.img}" alt="${stylistData.name}" class="img-responsive img-cover aspect-portrait" />
          </div>
          <div class="stylist-hero-content pl-4" style="padding-left: var(--sp-4);">
            <h1>Meet ${stylistData.name}, ${stylistData.role}</h1>
            <p style="font-size: 1.15rem; color: var(--c-charcoal); font-style: italic; max-width: 600px; margin: 0 0 1rem 0; border-left: 4px solid var(--c-sage); padding-left: 1rem; text-align: left;">
              ${stylistData.name} is a premier ${stylistData.role.toLowerCase()} based in Waxahachie, TX, specializing in ${stylistData.specialties}. Discover her portfolio and book your next transformation.
            </p>
            <p class="text-large mb-4">${stylistData.bio}</p>
            <div class="micro-stats d-flex gap-4 mb-4" style="display:flex; gap: var(--sp-4); margin-bottom: var(--sp-4);">
              <div>
                <strong>Experience</strong><br>
                <span>${stylistData.experience}</span>
              </div>
              <div>
                <strong>Specialties</strong><br>
                <div class="tags-list mt-2" style="margin-top: 8px;">
                  ${stylistData.specialties.split(', ').map(s => `<span class="badge" style="background-color: var(--c-sage-light); border: none; padding: 6px 12px; font-weight: 500;">${s}</span>`).join('')}
                </div>
              </div>
            </div>
            <div style="display: flex; gap: 1rem; align-items: center; margin-top: 1.5rem; flex-wrap: wrap;">
              <a href="/book" class="btn btn-primary">Book with ${stylistData.name}</a>
              <button onclick="if(navigator.share) { navigator.share({title: 'Book ${stylistData.name} at A Deja Vu Experience', url: window.location.href}).catch(console.error); } else { navigator.clipboard.writeText(window.location.href); alert('Link copied to clipboard!'); }" class="btn btn-outline" style="border-radius: 50px; padding: 0.8rem 1.5rem; display: flex; align-items: center; gap: 0.5rem; font-weight: bold; font-size: 0.95rem; cursor: pointer; transition: all 0.2s;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                  Share Profile
              </button>
              <button onclick="document.getElementById('stylist-review-modal').style.display='flex'" class="btn" style="background: #4285F4; color: white; border: none; border-radius: 50px; padding: 0.8rem 1.5rem; display: flex; align-items: center; gap: 0.5rem; font-weight: bold; font-size: 0.95rem; cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                  ⭐ Review ${stylistData.name}
              </button>
              
              <div style="display: flex; flex-direction: column; justify-content: center; margin-left: 0.5rem; border-left: 2px solid var(--c-border); padding-left: 1.5rem;">
                 <div style="display: flex; align-items: center; gap: 4px;">
                    <span style="color: #f4b400; font-size: 1.25rem; letter-spacing: 1px;">★★★★★</span>
                    <span style="font-weight: 800; color: var(--c-charcoal); font-size: 1.1rem; margin-left: 0.2rem;">5.0</span>
                 </div>
                 <span style="font-size: 0.8rem; color: #777; font-weight: 500; text-transform: uppercase; letter-spacing: 1px;">Google Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Portfolio / Canvas -->
      <section class="section bg-sage-light" style="background-color: var(--c-sage-light);">
        <div class="container">
          <h2 class="text-center">${stylistData.name}'s Canvas</h2>
          <p class="text-center text-charcoal-light mb-4 text-lead max-w-700 mx-auto" style="max-width: 700px; margin: 0 auto var(--sp-4) auto;">A glimpse into the artistry and transformations crafted by ${stylistData.name}.</p>
          
          ${stylistData.portfolio && stylistData.portfolio.length > 0 ? `
          <!-- Portfolio grid using stylist-specific images -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 2rem;">
            ${stylistData.portfolio.map((img, i) => `
              <div style="border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08); aspect-ratio: 1; position: relative;">
                <img src="${img}" alt="${stylistData.name} portfolio work" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; cursor: pointer; display: block;" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'" />
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%); pointer-events: none;"></div>
                <div style="position: absolute; bottom: 1rem; left: 1rem; color: white; font-size: 0.8rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;">
                  ${stylistData.specialties.split(', ')[i % stylistData.specialties.split(', ').length]}
                </div>
              </div>
            `).join('')}
            <!-- Third canvas slot: always show stylist's primary service image -->
            <div style="border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08); aspect-ratio: 1; background: var(--c-sage); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 2rem; gap: 1rem;">
              <span style="font-size: 2.5rem;">✂️</span>
              <h3 style="color: white; font-size: 1.2rem; margin: 0;">Book with ${stylistData.name}</h3>
              <p style="color: rgba(255,255,255,0.85); font-size: 0.875rem; margin: 0;">${stylistData.specialties.split(', ').slice(0, 2).join(' & ')}</p>
              <a href="/book" style="background: white; color: var(--c-sage); padding: 0.6rem 1.5rem; border-radius: 30px; font-size: 0.875rem; font-weight: 700; text-decoration: none; margin-top: 0.5rem;">Reserve a Spot</a>
            </div>
          </div>
          ` : `
          <!-- Fallback grid for stylists without portfolio data -->
          <div class="grid grid-3 mt-4" style="margin-top: var(--sp-4);">
            <div class="portfolio-item rounded aspect-square" style="overflow:hidden; box-shadow: var(--shadow-sm);">
              <img src="/images/services/haircut-and-style.jpg" alt="Portfolio piece" class="img-cover" style="transition: transform 0.5s; cursor: pointer;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div class="portfolio-item rounded aspect-square" style="overflow:hidden; box-shadow: var(--shadow-sm);">
              <img src="/images/services/hair-coloring.jpg" alt="Portfolio piece" class="img-cover" style="transition: transform 0.5s; cursor: pointer;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
            <div class="portfolio-item rounded aspect-square" style="overflow:hidden; box-shadow: var(--shadow-sm);">
              <img src="/images/portfolio/highlights-result.jpg" alt="Portfolio piece" class="img-cover" style="transition: transform 0.5s; cursor: pointer;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" />
            </div>
          </div>
          `}
        </div>
      </section>


      <!-- 3. Final CTA / Funnel -->
      <section class="section container text-center" style="padding-top: 0;">
        <h2>Ready for a change?</h2>
        <a href="/book" class="btn btn-primary mt-4" style="margin-top: var(--sp-4);">Reserve ${stylistData.name}'s Next Opening</a>
        <div style="margin-top: 1rem; margin-bottom: 4rem; font-size: 0.9rem; color: var(--c-charcoal);">
            Or call the salon directly at <a href="tel:+17249354450" style="color: var(--c-sage); font-weight: bold; text-decoration: none;">(724) 935-4450</a> to request ${stylistData.name}.
        </div>
      </section>

      <!-- Dynamic Review Modal for Specific Stylist -->
      <div id="stylist-review-modal" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 9999; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
          <div style="background: white; border-radius: 16px; padding: 2.5rem; max-width: 500px; width: 90%; text-align: left; box-shadow: 0 10px 40px rgba(0,0,0,0.2); position: relative; max-height: 90vh; overflow-y: auto;">
              <button onclick="document.getElementById('stylist-review-modal').style.display='none'" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #888;">&times;</button>
              
              <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                <div style="width: 60px; height: 60px; border-radius: 50%; overflow: hidden; border: 2px solid var(--c-sage-light); flex-shrink: 0;">
                   <img src="${stylistData.img}" alt="${stylistData.name}" style="width: 100%; height: 100%; object-fit: cover;" />
                </div>
                <div>
                   <h3 style="margin: 0; color: var(--c-charcoal); font-size: 1.4rem;">Review ${stylistData.name}</h3>
                   <span style="color: #f4b400; font-size: 1rem; letter-spacing: 1px;">★★★★★</span>
                </div>
              </div>

              <div style="background: #fdfbf7; padding: 1rem; border-radius: 12px; margin-bottom: 1.5rem; border: 1px solid #eee;">
                  <label for="review-service-select" style="font-weight: bold; color: var(--c-charcoal); display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">1. What service did you receive?</label>
                  <select id="review-service-select" onchange="document.getElementById('generated-review-text').value = 'I just had an amazing appointment with ${stylistData.name} at A Deja Vu Experience! She gave me a fantastic ' + this.value + ' and I couldn\\'t be happier with the results. Highly recommend booking with her!'" style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 6px; margin-bottom: 1rem; font-size: 1rem; background: white;">
                      <option value="Haircut & Style">Haircut & Style</option>
                      <option value="Balayage">Balayage</option>
                      <option value="Highlight">Highlight / Color</option>
                      <option value="Extensions">Extensions</option>
                      <option value="treatment">Treatment</option>
                  </select>

                  <label style="font-weight: bold; color: var(--c-charcoal); display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">2. Copy your 5-Star Review:</label>
                  <textarea id="generated-review-text" rows="4" style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 6px; font-family: inherit; font-size: 0.95rem; line-height: 1.5; resize: none; margin-bottom: 0.5rem;">I just had an amazing appointment with ${stylistData.name} at A Deja Vu Experience! She gave me a fantastic Haircut & Style and I couldn't be happier with the results. Highly recommend booking with her!</textarea>
                  
                  <button onclick="navigator.clipboard.writeText(document.getElementById('generated-review-text').value); const btn = this; const originalText = btn.innerHTML; btn.innerHTML = '✓ Copied!'; btn.style.background = 'var(--c-sage)'; btn.style.color='white'; setTimeout(() => { btn.innerHTML = originalText; btn.style.background = '#eef3ef'; btn.style.color='var(--c-sage)'; }, 2000);" style="width: 100%; padding: 0.75rem; border: none; border-radius: 6px; background: #eef3ef; color: var(--c-sage); font-weight: bold; cursor: pointer; transition: all 0.2s;">
                      📋 Copy Review to Clipboard
                  </button>
              </div>

              <div style="display: flex; gap: 1rem; align-items: center; background: #f8f9fa; padding: 1rem; border-radius: 12px; margin-bottom: 1.5rem;">
                  <!-- QR code targeting Google Maps Shortlink -->
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent('https://maps.app.goo.gl/N7zJcmP5HxvQnicFA')}" alt="Scan to Review ${stylistData.name}" style="width: 80px; height: 80px; display: block; border-radius: 8px; border: 1px solid #ddd; flex-shrink: 0;" />
                  <div style="font-size: 0.85rem; color: #666; line-height: 1.4;">
                      <strong style="color: var(--c-charcoal); display: block; margin-bottom: 0.25rem;">Scan with your phone</strong>
                      Use your camera to open the Google Maps review page directly on your mobile device.
                  </div>
              </div>

              <a href="https://maps.app.goo.gl/N7zJcmP5HxvQnicFA" target="_blank" onclick="document.getElementById('stylist-review-modal').style.display='none'" class="btn" style="display: block; width: 100%; text-align: center; border-radius: 30px; font-weight: bold; font-size: 1.1rem; padding: 1rem; background: #4285F4; color: white; text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                  Open Google to Paste Review
              </a>
          </div>
      </div>
    </div>
  `;
}
