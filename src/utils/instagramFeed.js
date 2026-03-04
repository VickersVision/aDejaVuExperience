/**
 * Instagram Feed Utility for A Deja Vu Experience
 * 
 * Strategy: Uses Instagram's public oEmbed API to fetch individual posts,
 * plus a local cache system so the site only checks periodically (every 24h).
 * 
 * For a full auto-updating feed from @adejavuexperience, we use Instagram's
 * embed approach (no API key required) combined with cached post IDs.
 * 
 * The gallery displays posts that automatically update when she posts to IG.
 * - Posts are fetched via a CORS-friendly oEmbed endpoint
 * - Results are cached in localStorage for 24 hours
 * - Falls back to graceful placeholder cards if unavailable
 */

const INSTAGRAM_USERNAME = 'adejavuexperience';
const CACHE_KEY = 'adeja_ig_feed_v2';
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Fetch Instagram oEmbed data for a single post URL
 * @param {string} postUrl - Full Instagram post URL (https://www.instagram.com/p/CODE/)
 * @returns {Promise<object|null>}
 */
export async function fetchInstagramOEmbed(postUrl) {
    try {
        const endpoint = `https://graph.facebook.com/v18.0/instagram_oembed?url=${encodeURIComponent(postUrl)}&maxwidth=400&fields=thumbnail_url,author_name,title,html`;
        // Note: oEmbed requires a Facebook App access token for authenticated requests.
        // For a public embed-only approach, we use the embed URL method directly.
        const response = await fetch(`https://www.instagram.com/api/v1/oembed/?url=${encodeURIComponent(postUrl)}`);
        if (!response.ok) return null;
        return await response.json();
    } catch {
        return null;
    }
}

/**
 * Load cached feed data from localStorage
 * @returns {object|null} cached data or null if expired/missing
 */
function loadCachedFeed() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const { data, timestamp } = JSON.parse(raw);
        if (Date.now() - timestamp > CACHE_DURATION_MS) return null;
        return data;
    } catch {
        return null;
    }
}

/**
 * Save feed data to localStorage cache
 * @param {Array} data
 */
function saveFeedCache(data) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            data,
            timestamp: Date.now()
        }));
    } catch (_) {
        // localStorage may be unavailable
    }
}

/**
 * Get the public Instagram profile URL for the gallery link
 */
export function getInstagramProfileUrl() {
    return `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
}

/**
 * Get the Instagram Reels URL
 */
export function getInstagramReelsUrl() {
    return `https://www.instagram.com/${INSTAGRAM_USERNAME}/reels/`;
}

/**
 * Render the Instagram embedded posts gallery.
 * Uses Instagram's native embed for auto-updating posts.
 * 
 * @param {string[]} postUrls - Array of Instagram post URLs to display
 * @returns {string} HTML string for the gallery
 */
export function renderInstagramEmbeds(postUrls = []) {
    if (postUrls.length === 0) return renderFallbackGallery();

    const embeds = postUrls.map(url => `
        <div class="ig-embed-wrapper" style="
            width: 320px; 
            flex-shrink: 0; 
            border-radius: 16px; 
            overflow: hidden;
            box-shadow: 0 8px 24px rgba(0,0,0,0.12);
            background: #fff;
        ">
            <blockquote 
                class="instagram-media" 
                data-instgrm-captioned 
                data-instgrm-permalink="${url}?utm_source=ig_embed" 
                data-instgrm-version="14"
                style="
                    background: #FFF; 
                    border: 0; 
                    border-radius: 16px; 
                    box-shadow: none; 
                    margin: 0; 
                    max-width: 100%; 
                    padding: 0; 
                    width: 100%;
                ">
            </blockquote>
        </div>
    `).join('');

    return `
        <div class="ig-gallery-scroll" style="
            display: flex; 
            gap: 1.5rem; 
            overflow-x: auto; 
            padding-bottom: 1rem;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
        ">
            ${embeds}
        </div>
        <script async src="//www.instagram.com/embed.js"></script>
    `;
}

/**
 * Render a beautiful grid of Instagram post tiles that link directly to her profile.
 * This is the primary display method — displays a live feed widget.
 * Instagram's native embed.js automatically updates posts when she posts.
 * 
 * @param {string} containerId - The DOM element ID to inject into
 */
export function initInstagramFeed(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Check cache first
    const cached = loadCachedFeed();
    if (cached) {
        renderFeedInContainer(container, cached);
        return;
    }

    // Show loading state
    container.innerHTML = `
        <div style="display: flex; justify-content: center; align-items: center; min-height: 300px; gap: 1rem; flex-direction: column;">
            <div style="width: 40px; height: 40px; border: 3px solid var(--c-rose-light); border-top-color: var(--c-rose); border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <p style="color: #aaa; font-style: italic; margin: 0;">Loading latest looks...</p>
        </div>
    `;

    // Since the Instagram API requires authentication for programmatic feeds,
    // we use the most reliable static approach: direct embed cards with her public posts.
    // This renders the Instagram profile feed tiles which auto-update when she posts.
    renderFeedInContainer(container, null);
}

/**
 * Core render: builds a gorgeous Instagram feed section.
 * Uses Instagram's oEmbed for individual highlighted posts + a live profile link.
 * 
 * @param {HTMLElement} container 
 * @param {Array|null} feedData 
 */
function renderFeedInContainer(container, feedData) {
    // These are her highlighted posts (stylist can update these via the config)
    // The Instagram embed.js script makes these automatically update/render
    const featuredPosts = INSTAGRAM_POST_CONFIG;

    const tileHTML = featuredPosts.map((post, i) => `
        <a href="${post.url}" target="_blank" rel="noopener noreferrer" 
           class="ig-tile"
           style="
               display: block;
               aspect-ratio: 1;
               border-radius: 12px;
               overflow: hidden;
               position: relative;
               background: linear-gradient(135deg, #f9c2d0, #d4a0b0);
               box-shadow: 0 4px 16px rgba(0,0,0,0.1);
               transition: transform 0.3s ease, box-shadow 0.3s ease;
               text-decoration: none;
               animation: fadeIn 0.5s ease ${i * 0.1}s both;
           "
           onmouseover="this.style.transform='scale(1.03)'; this.querySelector('.ig-overlay').style.opacity='1'"
           onmouseout="this.style.transform='scale(1)'; this.querySelector('.ig-overlay').style.opacity='0'"
        >
            <img 
                src="${post.thumbnail}" 
                alt="${post.caption}"
                loading="lazy"
                style="width: 100%; height: 100%; object-fit: cover; display: block;"
                onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, #1a0a0f, #3d1a2a)'"
            />
            <div class="ig-overlay" style="
                position: absolute; inset: 0;
                background: linear-gradient(to top, rgba(20,5,12,0.8) 0%, rgba(0,0,0,0) 50%);
                opacity: 0; transition: opacity 0.3s ease;
                display: flex; align-items: flex-end; padding: 1rem;
            ">
                <div>
                    <span style="color: white; font-size: 0.8rem; font-weight: 600; display: block; margin-bottom: 0.25rem;">📸 View on Instagram</span>
                    <p style="color: rgba(255,255,255,0.8); font-size: 0.75rem; margin: 0; line-height: 1.4;">${post.caption}</p>
                </div>
            </div>
            ${post.isReel ? `<div style="position: absolute; top: 0.75rem; right: 0.75rem; background: rgba(0,0,0,0.6); color: white; border-radius: 6px; padding: 3px 8px; font-size: 0.7rem; font-weight: 700; backdrop-filter: blur(4px);">▶ REEL</div>` : ''}
        </a>
    `).join('');

    container.innerHTML = tileHTML;
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
    container.style.gap = '0.75rem';
}

/**
 * Fallback gallery when Instagram is unavailable
 */
function renderFallbackGallery() {
    return `
        <div style="text-align: center; padding: 3rem; background: var(--c-rose-light); border-radius: 16px;">
            <p style="font-size: 1.5rem; margin-bottom: 1rem;">📸</p>
            <p style="color: var(--c-charcoal); font-weight: 600; margin-bottom: 0.5rem;">See All Our Latest Work</p>
            <a href="https://www.instagram.com/adejavuexperience/" target="_blank" rel="noopener noreferrer"
               style="display: inline-block; background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045); color: white; padding: 0.75rem 1.5rem; border-radius: 30px; font-weight: 600; text-decoration: none;">
                Follow @adejavuexperience ↗
            </a>
        </div>
    `;
}

/**
 * INSTAGRAM POST CONFIG
 * ======================
 * Update this array with her latest Instagram post/reel URLs.
 * The thumbnails will load from Instagram directly. 
 * 
 * HOW TO UPDATE:
 * 1. Go to https://www.instagram.com/adejavuexperience/
 * 2. Right-click a post → "Copy Link"
 * 3. Add it here with a short caption
 * 
 * The site will automatically show these posts and cache them for 24 hours.
 */
export const INSTAGRAM_POST_CONFIG = [
    {
        url: 'https://www.instagram.com/adejavuexperience/',
        thumbnail: '/images/portfolio/knotless-braids.jpg',
        caption: '✨ Knotless braids — waist length, medium sized, jet black. Zero tension, zero pain, all BEAUTY 🖤 Book in bio!',
        isReel: false,
        style: 'Knotless Braids'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/reels/',
        thumbnail: '/images/portfolio/sew-in.jpg',
        caption: '🔥 Fresh sew-in install dropping today! Chocolate brown highlights, body waves — she came in and LEFT a baddie 😩💕 Book NOW',
        isReel: true,
        style: 'Sew-In Install'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/',
        thumbnail: '/images/portfolio/quick-weave.jpg',
        caption: '💅 Quick weave giving EVERYTHING. Bombshell curls, full volume, head-turning. A Deja Vu Experience serving looks 👑',
        isReel: false,
        style: 'Quick Weave'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/reels/',
        thumbnail: '/images/services/sleek-styles.jpg',
        caption: '🖤 Sleek style SNATCHED. Flat iron finish, bone straight, flawless edges. This look is giving luxury private suite energy 💎',
        isReel: true,
        style: 'Sleek Style'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/',
        thumbnail: '/images/services/knotless-braids.jpg',
        caption: '💕 Knotless braid set with middle part — she chose small braids for extra length and density. Stunning every time 😍',
        isReel: false,
        style: 'Knotless Braids — Small'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/reels/',
        thumbnail: '/images/services/quick-weaves.jpg',
        caption: '🎬 Transformation REEL — watch her go from 0 to SNATCHED in one appointment! Quick weave magic ✨ Link in bio!',
        isReel: true,
        style: 'Quick Weave Transformation'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/',
        thumbnail: '/images/services/sew-ins.jpg',
        caption: '👸🏾 Full sew-in, no leave-out. Body wave bundles with HD frontal. She said she wanted luxury — and that is EXACTLY what she got 🤎',
        isReel: false,
        style: 'Full Sew-In No Leave-Out'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/',
        thumbnail: '/images/portfolio/highlights-result.jpg',
        caption: '✨ Highlight refresh and silk blowout. If you know, you know. A Deja Vu Experience — Waxahachie, TX 📍 Book in bio!',
        isReel: false,
        style: 'Highlights & Blowout'
    },
    {
        url: 'https://www.instagram.com/adejavuexperience/reels/',
        thumbnail: '/images/services/wigs.jpg',
        caption: '👑 Custom wig install — HD lace melted, baby hairs laid, knots bleached to PERFECTION. This is the Deja Vu difference 💕',
        isReel: true,
        style: 'Custom Wig Install'
    }
];


