export function StylistCard({ name, title, imageUrl, specialties, linkUrl }) {
  const specialtiesHtml = specialties.map(s => `<span class="badge">${s}</span>`).join('');
  return `
    <a href="${linkUrl}" class="card" style="text-decoration: none; color: inherit; display: block;">
      <div class="card-img square">
        <img src="${imageUrl}" alt="${name} - ${title}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3 style="margin-bottom: 4px;">${name}</h3>
        <p class="text-brand" style="font-size: 0.9rem; font-weight: 500; margin-bottom: 12px;">${title}</p>
        <div class="tags-list">
          ${specialtiesHtml}
        </div>
        
        <!-- 5-Star Ratings Component -->
        <div style="display: flex; align-items: center; gap: 6px; margin-top: 0.5rem; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 0.75rem;">
           <span style="color: #f4b400; font-size: 1rem; letter-spacing: 1px;">★★★★★</span>
           <span style="font-weight: 700; color: var(--c-charcoal); font-size: 0.9rem;">5.0</span>
           <span style="font-size: 0.7rem; color: #888; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">Google</span>
        </div>

        <span class="card-cta d-inline-block mt-3" style="color: var(--c-sage); font-weight: bold; padding-top: 0.5rem;">View Portfolio &rarr;</span>
      </div>
    </a>
  `;
}
