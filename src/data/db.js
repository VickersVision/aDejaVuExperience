// Centralized Database for A Deja Vu Experience
// Owner: Adayshia | Waxahachie, TX | Home-Based Private Suite

export const TEAM = [
    {
        id: 'adayshia',
        name: 'Adayshia',
        role: 'Master Stylist & Owner',
        experience: '10+ Years',
        specialties: 'Sew Ins, Knotless Braids, Quick Weaves, Sleek Styles, Wigs, Tape Ins',
        bio: 'Hey beautiful – I\'m so glad you\'re here! I\'m Adayshia, the hands and heart behind A Deja Vu Experience. Whether you\'re a first-time client or a returning beauty, I want to welcome you to a space where professionalism meets creativity, and where every look is crafted with care. I\'ve been in the hair industry for 10 years now, and I still fall in love with it every day. From protective styling to high-glam installs, I specialize in looks that are not only beautiful but also tailored to your lifestyle, hair health, and personal vibe.',
        img: '/images/team/adayshia.jpg',
        portfolio: ['/images/portfolio/sew-in.jpg', '/images/portfolio/knotless-braids.jpg', '/images/portfolio/quick-weave.jpg']
    }
];

export const SERVICES = [
    {
        id: 'sew-ins',
        name: 'Sew Ins',
        subtitle: 'Flawless installs tailored to your lifestyle and hair health.',
        description: 'Protective and glamorous, a sew-in weave is one of the most versatile styles available. Whether you want natural fullness, added length, or a completely new look, Adayshia crafts each install with precision and care to protect your natural hair.',
        img: '/images/services/sew-ins.jpg',
        extraContent: {
            title: 'Why Choose a Sew-In?',
            body: 'Sew-in weaves are one of the most protective styles you can choose. They keep your natural hair tucked away, reducing manipulation and breakage while allowing you to achieve virtually any look. With proper installation and aftercare, a sew-in can last 6-8 weeks.\n\nAt A Deja Vu Experience, every sew-in begins with a thorough consultation to assess your hair health and natural texture. Hair must be washed and completely dry before your appointment. Please note: hair extensions are not provided and must be purchased separately.',
            link: 'Book Your Sew-In Consultation'
        },
        pricing: [
            {
                name: 'Partial Sew In',
                price: '$150',
                slug: 'partial-sew-in',
                duration: '2 Hours',
                details: 'A partial sew-in adds volume and length to specific sections of your hair while leaving some natural hair out for a blended, seamless finish. Perfect for a natural-looking enhancement.',
                bestPractice: 'Come with hair washed and completely dry. Hair extensions are not provided — purchase ahead of time. Your leave-out should be moisturized and heat-prepped for best blending results.'
            },
            {
                name: 'Full Sew In (No Leave Out)',
                price: '$200',
                slug: 'full-sew-in',
                duration: '3 Hours',
                details: 'A full sew-in with no leave-out provides total coverage and maximum versatility. A closure or frontal is used to mimic a natural hairline, giving you a flawless, wig-like finish.',
                bestPractice: 'Purchase your bundles and closure/frontal ahead of time. Arrive with hair washed and fully dried. Regular maintenance and oiling of your scalp will keep your natural hair healthy throughout the install.'
            },
            {
                name: 'Vixen Sew In',
                price: '$225',
                slug: 'vixen-sew-in',
                duration: '3 Hours 30 Minutes',
                details: 'The Vixen sew-in uses a unique four-section braiding pattern that allows you to wear your hair in four different ways — ponytails, parts, side styles, and more. Incredibly versatile and protective.',
                bestPractice: 'The Vixen technique takes additional time and skill. Come prepared with 3+ bundles depending on length. This style allows maximum styling versatility but requires careful daily maintenance.'
            }
        ]
    },
    {
        id: 'quick-weaves',
        name: 'Quick Weaves',
        subtitle: 'Signature looks delivered with speed and style.',
        description: 'Quick weaves are a fast, affordable way to achieve a full, glamorous look. At A Deja Vu Experience, each quick weave is crafted with attention to blending, density, and your personal style — from straight and sleek to curly and voluminous.',
        img: '/images/services/quick-weaves.jpg',
        pricing: [
            {
                name: 'Bombshell Curls',
                price: '$45',
                slug: 'bombshell-curls',
                duration: '40 Minutes',
                details: 'Adayshia\'s signature curl look with light to heavy layers, trim included for a sleek and voluminous finish. This is the look that defines the Deja Vu Experience.',
                bestPractice: 'Great for events, photoshoots, or when you want a full, glamorous look fast. Results are stunning — come ready to slay!'
            },
            {
                name: 'Pin Curls',
                price: '$50',
                slug: 'pin-curls',
                duration: '1 Hour',
                details: 'Book for a fresh curl and pin up for longevity. Perfect for the day of photoshoots, birthday celebrations, events, and more. Please bring your own pins!',
                bestPractice: 'Ideal for special occasions. Curls are set and pinned for maximum hold throughout the day/night. Makes your look last beautifully for any event.'
            },
            {
                name: 'Traditional Quick Weave',
                price: '$125',
                slug: 'traditional-quick-weave',
                duration: '1 Hour 30 Minutes',
                details: 'Includes scalp prep & braid down, protective cap application, full or partial weave install, styling of your choice (straight, curls, layers, etc.), and a basic trim and blend for a seamless finish.',
                bestPractice: 'Purchase your hair extensions in advance. Come with a protective style underneath. The protective cap is applied to safeguard your natural hair throughout the process.'
            },
            {
                name: 'Blunt Cut Bob Quick Weave',
                price: '$100',
                slug: 'blunt-cut-bob-quick-weave',
                duration: '2 Hours',
                details: 'A precision cut is included. Hair should be no longer than 12 inches for the perfect bob finish. Clean lines, maximum impact.',
                bestPractice: 'This style requires a cut, so come ready for a transformation. The blunt bob is one of the most striking, highest-impact looks — ideal for a fresh new chapter.'
            }
        ]
    },
    {
        id: 'knotless-braids',
        name: 'Knotless Braids',
        subtitle: 'Protective, painless, and picture-perfect braids.',
        description: 'Knotless braids are a modern, tension-free take on the classic box braid. Starting with your natural hair and gradually adding extensions, they lay flatter, last longer, and put significantly less stress on your scalp and edges.',
        img: '/images/services/knotless-braids.jpg',
        extraContent: {
            title: 'Why Knotless?',
            body: 'Unlike traditional braids that begin with a knot, knotless braids start with your natural hair, then gradually incorporate extensions. This technique dramatically reduces tension at the root, which means less pain, less breakage, and healthier edges.\n\nKnotless braids also lay flatter against the scalp for a more natural look, last 4-8 weeks with proper care, and are incredibly versatile — wear them down, in a ponytail, bun, half-up, or any style you love. Hair extensions are not provided and must be purchased separately.'
        },
        pricing: [
            {
                name: 'Small Knotless Braids',
                price: 'Starts at $225',
                slug: 'small-knotless',
                duration: '6+ Hours',
                details: 'Fine, small-sized knotless box braids for a detailed, long-lasting look. Small braids offer maximum versatility and style longevity of 6-8 weeks.',
                bestPractice: 'Small braids take the most time. Come with hair pre-washed, dried, and detangled. Bring snacks, drinks, and entertainment for longer sessions!'
            },
            {
                name: 'Medium Knotless Braids',
                price: 'Starts at $175',
                slug: 'medium-knotless',
                duration: '4-5 Hours',
                details: 'The most popular size — medium knotless braids balance volume, time, and longevity beautifully. Shoulder to mid-back length is standard.',
                bestPractice: 'Come washed and dried. Medium braids typically last 4-6 weeks with proper nighttime care (satin bonnet or silk pillowcase) and regular scalp moisturizing.'
            },
            {
                name: 'Large Knotless Braids',
                price: 'Starts at $130',
                slug: 'large-knotless',
                duration: '2-3 Hours',
                details: 'Bold, chunky knotless braids for a statement look. Faster to install and still completely protective for your natural hair.',
                bestPractice: 'Large braids are great for a bold, fashion-forward look. Refresh around week 3-4 to maintain clean edges and a neat appearance.'
            },
            {
                name: 'Kid\'s Knotless Braids (age 4-6)',
                price: '$130',
                slug: 'kids-knotless',
                duration: '3-4 Hours',
                details: 'Medium-sized knotless braids from shoulder to mid-back length for children. Gentle, patient service focused on your little one\'s comfort.',
                bestPractice: 'Come washed and dried. Hair extensions are not provided. Little ones are welcome to bring tablets, headphones, or snacks to stay comfortable during the session.'
            }
        ]
    },
    {
        id: 'sleek-styles',
        name: 'Sleek Styles',
        subtitle: 'Polished, smooth, and statement-ready looks.',
        description: 'Sleek ponytails, buns, and blowouts — these are the styles that turn heads. Whether you\'re heading to an event, a photoshoot, or just want a clean, polished everyday look, Adayshia delivers sleek styles that last.',
        img: '/images/services/sleek-styles.jpg',
        pricing: [
            {
                name: 'Sleek Ponytail',
                price: 'Starts at $65',
                slug: 'sleek-ponytail',
                duration: '1 Hour 30 Minutes',
                details: 'A polished, high-shine ponytail with a clean, laid hairline. Hair is prepped, slicked, and wrapped for a sleek, professional finish.',
                bestPractice: 'Come with hair washed and prepped. Accessories like bows or hair jewelry are not provided but are welcome to bring. Edge control and holding spray keep this style pristine longer.'
            },
            {
                name: 'Knotless Bun',
                price: 'Starts at $75',
                slug: 'knotless-bun',
                duration: '1 Hour 30 Minutes',
                details: 'A low-tension bun style that gives a sleek, soigné look. Clean edges, smooth crown, and long-lasting hold make this perfect for any occasion.',
                bestPractice: 'This versatile style works beautifully for weddings, professional settings, or everyday elegance. Add a hair accessory to elevate the look further.'
            }
        ]
    },
    {
        id: 'wigs',
        name: 'Wigs',
        subtitle: 'Flawless installs and custom wig units, made for you.',
        description: 'From natural-looking lace frontals to full wigs, Adayshia provides professional wig installs that look seamless and stay secure. Whether you have a pre-made unit or want a custom build, the result will always be flawless.',
        img: '/images/services/wigs.jpg',
        extraContent: {
            title: 'What to Expect at Your Wig Appointment',
            body: 'Wig appointments can vary widely depending on the type of wig and service needed. Bring your wig pre-washed and ready to style. If you need your lace to be tinted or customized, bring lace tint that matches your skin tone.\n\nFor the most natural finish, a proper wig cap and adhesive (or adhesive-free method depending on your preference) will be used. A consultation is available for clients who aren\'t sure which type of wig or install method is right for them.'
        },
        pricing: [
            {
                name: 'Wig Install (Glue-Free / Wig Grip)',
                price: 'Starts at $75',
                slug: 'wig-install-gluefree',
                duration: '1 Hour',
                details: 'A secure, non-damaging adhesive-free wig installation using wig grips or band methods. Safe for all hair types and for those sensitive to glue.',
                bestPractice: 'Bring your pre-made wig ready to install. This method is highly recommended for protecting your hairline and for clients who wear wigs frequently.'
            },
            {
                name: 'Wig Install (Adhesive / Glue)',
                price: 'Starts at $100',
                slug: 'wig-install-glue',
                duration: '1 Hour 30 Minutes',
                details: 'A professional adhesive installation for a realistic, long-lasting hold. Lace is customized, hairline is laid, and finish is flawless.',
                bestPractice: 'Proper adhesive removal is critical — never pull or peel. Schedule a removal appointment or use a professional-grade adhesive remover to protect your natural hairline.'
            },
            {
                name: 'Custom Wig Build & Style',
                price: 'Consultation Required',
                slug: 'custom-wig',
                duration: '3+ Hours',
                details: 'A fully custom wig unit built to your specifications — density, length, color, and texture all selected and crafted by Adayshia to give you the exact look you envision.',
                bestPractice: 'Book a consultation first to discuss hair selection, density preferences, and budget. Custom units are an investment that can last 1-2+ years with proper care.'
            }
        ]
    },
    {
        id: 'tape-ins-clip-ins',
        name: 'Tape Ins & Clip In Extensions',
        subtitle: 'Effortless length and volume with zero commitment.',
        description: 'Want length without the long-term commitment? Tape-in and clip-in extensions are the easiest way to add instant volume and length. Adayshia applies and blends extensions seamlessly for a look that\'s completely undetectable.',
        img: '/images/services/extensions.jpg',
        pricing: [
            {
                name: 'Tape-In Extension Application',
                price: 'Starts at $125',
                slug: 'tape-in-application',
                duration: '2 Hours',
                details: 'Professional tape-in extension application. Hair is sectioned, extensions are placed close to the root, and everything is blended and styled for a natural finish.',
                bestPractice: 'Purchase your tape-in extensions ahead of time and bring them to your appointment. Avoid washing your hair for 24-48 hours after installation to allow adhesive to set properly.'
            },
            {
                name: 'Clip-In Extension Application & Style',
                price: 'Starts at $50',
                slug: 'clip-in-application',
                duration: '1 Hour',
                details: 'Clip-in extensions are placed and blended professionally, then styled to match your look. Great for special occasions or trying extensions before a longer-term commitment.',
                bestPractice: 'Remove clip-in extensions before sleeping to prolong their life. Store them on a hanger or wig stand to maintain shape and prevent tangling.'
            }
        ]
    },
    {
        id: 'kids',
        name: 'Kids Styles',
        subtitle: 'Gentle, fun, and beautiful styles for little ones (ages 4-9).',
        description: 'At A Deja Vu Experience, we create a calm, comfortable environment for children. Whether it\'s neat plaits, sleek styles, or knotless braids, every little one leaves feeling confident and beautiful.',
        img: '/images/services/kids-styles.jpg',
        pricing: [
            {
                name: 'Kid\'s Plaits',
                price: '$35',
                slug: 'kids-plaits',
                duration: '1 Hour',
                details: 'Up to 8 sections of neat plaits, braids, or ponytails. Includes blow dry and gentle styling. Style lasts 5-10 days. Hair accessories are not provided.',
                bestPractice: 'Come washed and dry. Suggest bringing a tablet or snack to keep little ones comfortable and still. $10 deposit required at booking.'
            },
            {
                name: 'Kid\'s Sleek Styles',
                price: '$50',
                slug: 'kids-sleek-styles',
                duration: '1 Hour 30 Minutes',
                details: 'A sleek ponytail, braid, or bun for your little one. Neat edges, a polished finish, and a style that\'ll last for school and special occasions.',
                bestPractice: 'Come washed and with dry hair. $10 deposit required at booking. Perfect for school photos, birthdays, or church events.'
            }
        ]
    }
];

export const PRODUCTS = [
    {
        title: 'Edge Control Extra Hold',
        brand: 'MIELLE ORGANICS',
        price: '$10.00',
        img: '/images/products/edge-control.jpg',
        slug: 'edge-control',
        benefits: ['Maximum hold for sleek styles', 'Won\'t flake or dry out', 'Nourishes and strengthens edges'],
        upsellService: { id: 'sleek-styles', text: 'Edge control is essential for any sleek ponytail or bun. Ask Adayshia about application techniques.' }
    },
    {
        title: 'Moisturizing Leave-In Conditioner',
        brand: 'CANTU',
        price: '$8.00',
        img: '/images/products/leave-in.jpg',
        slug: 'leave-in-conditioner',
        benefits: ['Deep moisturizes natural hair', 'Reduces breakage and tangles', 'Works on all hair types'],
        upsellService: { id: 'sew-ins', text: 'Keep your natural hair moisturized underneath your sew-in with a quality leave-in conditioner.' }
    },
    {
        title: 'Braid Spray',
        brand: 'ORS OLIVE OIL',
        price: '$7.00',
        img: '/images/products/braid-spray.jpg',
        slug: 'braid-spray',
        benefits: ['Keeps braids hydrated and frizz-free', 'Soothes itchy scalp', 'Lightweight, no buildup formula'],
        upsellService: { id: 'knotless-braids', text: 'Daily braid spray keeps your knotless braids looking fresh and your scalp comfortable between appointments.' }
    },
    {
        title: 'Lace Glue Remover',
        brand: 'GHOST BOND',
        price: '$15.00',
        img: '/images/products/lace-remover.jpg',
        slug: 'lace-remover',
        benefits: ['Safe adhesive dissolving formula', 'Protects hairline from damage', 'Works on all lace wig adhesives'],
        upsellService: { id: 'wigs', text: 'Proper glue removal is the #1 way to protect your natural hairline. Never peel — always dissolve first.' }
    },
    {
        title: 'Scalp Oil Serum',
        brand: 'WILD GROWTH',
        price: '$12.00',
        img: '/images/products/scalp-oil.jpg',
        slug: 'scalp-oil',
        benefits: ['Stimulates healthy hair growth', 'Nourishes and conditions the scalp', 'Reduces thinning and breakage'],
        upsellService: { id: 'sew-ins', text: 'Applying scalp oil 2-3x per week through your braid pattern keeps your natural hair healthy during protective styling.' }
    },
    {
        title: 'Satin Bonnets (2-Pack)',
        brand: 'KITSCH',
        price: '$14.00',
        img: '/images/products/satin-bonnet.jpg',
        slug: 'satin-bonnet',
        benefits: ['Preserves style and reduces frizz', 'Prevents breakage from cotton pillowcases', 'Works for all styles and lengths'],
        upsellService: { id: 'quick-weaves', text: 'Sleeping in a satin bonnet is the single most important thing you can do to extend the life of any style.' }
    }
];

export const BLOG_POSTS = [
    {
        id: '1',
        slug: 'protective-styling-101',
        category: 'hair-care',
        title: 'Protective Styling 101: How to Keep Your Natural Hair Thriving',
        synopsis: 'From sew-ins to braids, learn how to choose the right protective style and care for your natural hair underneath so it grows long and healthy.',
        date: 'January 10, 2026',
        authorId: 'adayshia',
        img: '/images/blog/protective-styling.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">Protective styling is one of the most powerful tools in your natural hair journey. When done correctly, it can dramatically reduce breakage, retain length, and give your hair a much-needed break from daily manipulation.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">What Counts as a Protective Style?</h3>
            <p style="margin-bottom: 1.5rem">A protective style is any hairstyle that tucks away your ends — the oldest and most fragile part of your hair — to reduce exposure to friction, heat, and elements. Popular options include sew-ins, knotless braids, twists, and wigs. The key is that your natural hair is tucked and minimally manipulated.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Don't Neglect Your Hair Underneath</h3>
            <p style="margin-bottom: 1.5rem">The biggest mistake people make with protective styles is forgetting about their natural hair once it's tucked away. Moisture and scalp care must continue throughout the entire wear period. Apply a lightweight oil or water-based moisturizer to your scalp 2-3 times per week to keep hair hydrated.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Know When to Take It Down</h3>
            <p style="margin-bottom: 1.5rem">A protective style that's left in too long can become damaging. Sew-ins should be taken down after 6-8 weeks. Braids after 6-8 weeks. Wigs can technically be worn indefinitely but should be removed and reinstalled to maintain scalp health. Leaving styles in too long leads to matting, breakage, and product buildup that can slow hair growth and damage your edges.</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'sew-ins', serviceSlug: 'full-sew-in', title: 'Ready for a Protective Style?', description: 'Book a full sew-in for the ultimate protective look.', cta: 'View Sew-In Services' },
            stylist: { id: 'adayshia', title: 'Book with Adayshia', description: 'Adayshia specializes in protective styles tailored to your hair health.', cta: 'Book Now' }
        }
    },
    {
        id: '2',
        slug: 'knotless-vs-traditional-braids',
        category: 'styling',
        title: 'Knotless vs. Traditional Box Braids: Which is Right for You?',
        synopsis: 'Breaking down the key differences between knotless and traditional braids so you can make the best choice for your hair health and style goals.',
        date: 'February 3, 2026',
        authorId: 'adayshia',
        img: '/images/blog/knotless-braids.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">Both styles are stunning and protective, but there are important differences that can significantly impact your hair health, comfort, and styling options.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">The Traditional Braid: The Classic</h3>
            <p style="margin-bottom: 1.5rem">Traditional box braids begin with a knot at the root — the extension hair is folded and looped to create the base of the braid. This can create more tension at the scalp, especially for those with fine or fragile edges. However, they tend to last slightly longer and hold up well against water and activity.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">The Knotless Braid: The Modern Evolution</h3>
            <p style="margin-bottom: 1.5rem">Knotless braids start with your own natural hair and gradually incorporate extension hair as the braid progresses down the shaft. This eliminates the knot entirely, which means: less tension at the root, healthier edges, less pain during installation, and a flatter, more natural-looking braid.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">My Recommendation</h3>
            <p style="margin-bottom: 1.5rem">If you have fine edges, have experienced traction alopecia, or want the most natural-looking finish — knotless every single time. The slightly higher price is absolutely worth the reduced risk to your hairline and the improved look. Your edges are precious!</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'knotless-braids', serviceSlug: 'medium-knotless', title: 'Book Your Braids', description: 'Choose from small, medium, or large knotless braids.', cta: 'View Pricing' },
            stylist: { id: 'adayshia', title: 'Consult with Adayshia', description: 'Let\'s find the perfect braid size and length for your lifestyle.', cta: 'Book Now' }
        }
    },
    {
        id: '3',
        slug: 'how-to-maintain-sew-in',
        category: 'hair-care',
        title: 'How to Maintain Your Sew-In Between Appointments',
        synopsis: 'A sew-in is an investment. Here\'s how to maximize its lifespan and keep your natural hair thriving underneath.',
        date: 'March 15, 2026',
        authorId: 'adayshia',
        img: '/images/blog/sew-in-care.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">You walked out of your appointment looking flawless. Now let's make sure that lasts as long as possible — while keeping your natural hair healthy underneath.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">1. Moisturize Your Scalp Weekly</h3>
            <p style="margin-bottom: 1.5rem">Your scalp still needs moisture even when your natural hair is tucked away. Use a lightweight scalp oil or diluted leave-in conditioner applied directly to your braid pattern through a spray bottle or applicator tip bottle 2-3 times per week.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">2. Wash Carefully</h3>
            <p style="margin-bottom: 1.5rem">Yes, you can wash your sew-in! Dilute your shampoo with water and apply it to your scalp in sections. Rinse thoroughly and gently squeeze (never rub) water out of the weave. Allow it to air dry thoroughly to prevent mildew and odor.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">3. Sleep in a Satin Bonnet Every Night</h3>
            <p style="margin-bottom: 1.5rem">This is non-negotiable. Cotton pillowcases create friction that frizzes and damages your weave — and worse, they pull moisture from your natural hair. A satin bonnet or silk pillowcase preserves your style and keeps your natural hair hydrated throughout the night.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">4. Know When to Come In for a Refresh</h3>
            <p style="margin-bottom: 1.5rem">A full sew-in should be refreshed or taken down completely at 6-8 weeks. Don't push it beyond 8 weeks — the natural hair grows out and starts to lump and mat against the tracks, which can cause serious breakage when removed.</p>
        `,
        relatedFunnel: {
            product: { id: 'scalp-oil', title: 'Scalp Oil Serum', description: 'Keep your natural hair nourished underneath your sew-in.', cta: 'Shop Scalp Oil' },
            service: { categoryId: 'sew-ins', serviceSlug: 'partial-sew-in', title: 'Time for a Refresh?', description: 'Book your next sew-in appointment with Adayshia.', cta: 'Book Now' },
            stylist: { id: 'adayshia', title: 'Consult Adayshia', description: 'Get personalized aftercare recommendations for your hair type.', cta: 'Book Consultation' }
        }
    },
    {
        id: '4',
        slug: 'wig-care-guide',
        category: 'styling',
        title: 'The Complete Wig Care Guide: Make Your Unit Last Longer',
        synopsis: 'Whether it\'s a lace front, full lace, or headband wig, proper care dramatically extends the life of your investment.',
        date: 'April 20, 2026',
        authorId: 'adayshia',
        img: '/images/blog/wig-care.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">A quality wig is an investment — and like any investment, how you care for it determines how long it pays off. Here's everything you need to know to keep your unit looking fresh and your hairline protected.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Proper Adhesive Removal</h3>
            <p style="margin-bottom: 1.5rem">If you're wearing a glued-down lace wig, never — and I mean NEVER — pull the lace off without proper adhesive removal. Apply a dissolving agent like Ghost Bond Remover or isopropyl alcohol to the lace's edge, let it soak in for 30-60 seconds, and gently peel starting at the corner. Rushing this step is how hairlines get damaged.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Washing Your Wig</h3>
            <p style="margin-bottom: 1.5rem">Wash your wig unit every 7-14 days of regular wear. Use a gentle, sulfate-free shampoo. Lay the wig flat on a wig stand, work shampoo through the hair in a downward direction (never circular — this causes tangles), rinse thoroughly, and condition from mid-shaft to ends only.</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Storing Correctly</h3>
            <p style="margin-bottom: 1.5rem">Store your wig on a wig stand or mannequin head to maintain its shape. If storing long-term, place in a silk bag in a cool, dry place away from direct sunlight. Heat and UV exposure will fade and dry out the hair fiber over time.</p>
        `,
        relatedFunnel: {
            product: { id: 'lace-remover', title: 'Wig Care Essentials', description: 'Protect your hairline with proper adhesive remover.', cta: 'Shop Now' },
            service: { categoryId: 'wigs', serviceSlug: 'wig-install-glue', title: 'Professional Wig Install', description: 'Get a flawless install that protects your natural edges.', cta: 'Book Now' },
            stylist: { id: 'adayshia', title: 'Ask Adayshia', description: 'Personalized wig care recommendations for your specific unit type.', cta: 'Book Consultation' }
        }
    },
    {
        id: '5',
        slug: 'quick-weave-vs-sew-in',
        category: 'styling',
        title: 'Quick Weave vs. Sew-In: Which Style Is Right for You?',
        synopsis: 'Both are beautiful and protective — but they serve very different purposes. Here\'s how to choose the right install for your lifestyle and hair goals.',
        date: 'March 20, 2026',
        authorId: 'adayshia',
        img: '/images/blog/quick-weave-tips.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">Two of my most-booked services — and the question I get asked almost every consultation: <em>"What's the difference between a quick weave and a sew-in, and which one should I get?"</em> Great question. Let me break it down for you.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">The Quick Weave: Speed, Glam, Versatility</h3>
            <p style="margin-bottom: 1.5rem">A quick weave is installed by gluing weft extensions directly onto a protective cap placed over your braided-down hair. It's faster, more affordable, and perfect for events, photoshoots, or when you want a fresh look without a major time commitment. My <strong>Bombshell Curls</strong> and <strong>Pin Curl</strong> quick weaves are fan favorites — full, bouncy, and absolutely gorgeous in under an hour. The tradeoff: quick weaves typically last 2-4 weeks with proper care.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">The Sew-In: Longevity, Protection, Luxury</h3>
            <p style="margin-bottom: 1.5rem">A sew-in weave is sewn onto a cornrow braid base without any glue. It's more durable, lasts 6-8 weeks, and is a true protective style — your natural hair stays braided and protected underneath. A sew-in feels more like "your own hair" because it moves naturally and you can wash it without the style coming apart. Options like my <strong>Vixen Sew-In</strong> let you wear ponytails, side parts, and more. It's the ultimate versatile protective install.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">My Recommendation by Lifestyle</h3>
            <p style="margin-bottom: 1.5rem">Choose a <strong>quick weave</strong> if: you want a fast turnaround, you have an event coming up, or you like to switch styles frequently. Choose a <strong>sew-in</strong> if: you want a longer-lasting protective style, care about length retention, or want to minimize day-to-day styling time. Not sure? Book a consultation and I'll tell you exactly what your hair needs. 💕</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'quick-weaves', serviceSlug: 'bombshell-curls', title: 'Book a Quick Weave with Adayshia', description: 'Fast, glamorous, and affordable. Starting at $45.', cta: 'View Quick Weave Pricing' },
            stylist: { id: 'adayshia', title: 'Book a Sew-In Instead', description: 'Ready for a full protective install? I\'ve got you covered.', cta: 'Book Now' }
        }
    },
    {
        id: '6',
        slug: 'how-to-prep-your-hair-before-appointment',
        category: 'hair-care',
        title: 'How to Prep Your Hair Before Your Appointment (And Why It Matters)',
        synopsis: 'Coming in prepared makes all the difference — for your results, your appointment time, and your hair health. Here\'s exactly what to do before you arrive.',
        date: 'April 5, 2026',
        authorId: 'adayshia',
        img: '/images/blog/hair-prep.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">One of the most common questions I get from new clients is: <em>"How should I come to my appointment?"</em> And I cannot stress this enough — how you prepare your hair before you arrive has a direct impact on your results, your appointment length, and the health of your natural hair. Here's everything you need to know.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">1. Come with Hair Washed and COMPLETELY Dry</h3>
            <p style="margin-bottom: 1.5rem">This is non-negotiable at A Deja Vu Experience. Your hair must be fully washed and completely dry before your appointment — not just damp, completely dry. Wet hair under a sew-in braid base holds moisture in, which leads to mildew, odor, and potential scalp issues. If you arrive with wet hair, I may need to reschedule your appointment — and I'd hate for that to happen to you.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">2. Purchase Your Extensions in Advance</h3>
            <p style="margin-bottom: 1.5rem">Hair extensions are not provided at my suite — you'll need to purchase your bundles, wigs, closures, or frontals before you arrive. Not sure what to buy? DM me on Instagram <strong>@adejavuexperience</strong> before your appointment and I'll tell you exactly what type, texture, and how many bundles you need for the look you want.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">3. Detangle Your Hair Before Arriving</h3>
            <p style="margin-bottom: 1.5rem">If your hair is matted or severely tangled, that adds time to your appointment — and potentially extra charges. Take 10-15 minutes after washing to gently detangle with a wide-tooth comb while applying a leave-in conditioner. Your hair (and your stylist) will thank you.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">4. Your Address is Sent the Day Before</h3>
            <p style="margin-bottom: 1.5rem">A Deja Vu Experience is a home-based private suite in Waxahachie, TX. Your appointment address will be texted to you the day before your scheduled visit. Please do not DM for the address — it's sent automatically via the booking system. 📍</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'sew-ins', serviceSlug: 'full-sew-in', title: 'Ready to Book?', description: 'Schedule your appointment now. Your transformation is waiting.', cta: 'Book Your Appointment' },
            stylist: { id: 'adayshia', title: 'Questions? DM Adayshia', description: 'Follow on Instagram for real-time tips, updates, and style inspo.', cta: 'Follow @adejavuexperience' }
        }
    },
    {
        id: '7',
        slug: 'protecting-your-edges',
        category: 'hair-care',
        title: 'Protecting Your Edges: Why Your Hairline is Everything',
        synopsis: 'Your edges are the most delicate part of your hair — and once they\'re gone, they\'re hard to get back. Here\'s how to protect them through every style.',
        date: 'April 28, 2026',
        authorId: 'adayshia',
        img: '/images/blog/edge-care.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">Your hairline is your crown, your frame — and it's also the most vulnerable part of your hair. Tension, improper installs, tight styles, and lack of moisture are the biggest culprits behind thinning edges and traction alopecia. As your stylist, protecting your edges is always my top priority in every install I do.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">What Causes Edge Thinning?</h3>
            <p style="margin-bottom: 1.5rem">The #1 cause of thinning edges is <strong>tension</strong> — too-tight braids, heavy extensions, or styles that constantly pull on the hairline. Other causes include sleeping without a satin bonnet, excessive use of edge control products with harsh alcohols, and wearing the same part in the same place repeatedly. Even your favorite ponytail can be thinning your edges if you're not careful.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">How I Protect Your Edges at Every Appointment</h3>
            <p style="margin-bottom: 1.5rem">At A Deja Vu Experience, I braid the hair in a way that distributes weight evenly without excessive pulling at the hairline. For styles like knotless braids, starting with your own hair (instead of a knot) removes tension at the root entirely. For sew-ins, I never sew tracks directly onto hairline braids — your edges are always left out or protected with a closure/frontal to ensure zero tension on the perimeter.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Daily Edge Care Routine</h3>
            <p style="margin-bottom: 1.5rem">Apply a lightweight oil (castor oil, jamaican black castor oil, or peppermint oil) to your edges 2-3 times per week. Massage gently to stimulate blood flow to the follicle. Wrap your edges with a satin scarf every night — and use a light-hold edge control (not a heavy gel that flakes and clogs follicles). Consistency is everything.</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'knotless-braids', serviceSlug: 'medium-knotless', title: 'Protect Your Edges with Knotless Braids', description: 'Zero tension at the root. The safest braid style for your hairline.', cta: 'Book Knotless Braids' },
            product: { id: 'scalp-oil', title: 'Scalp & Edge Oil', description: 'Nourish your scalp and hairline daily with our recommended growth oil.', cta: 'Shop Now' },
            stylist: { id: 'adayshia', title: 'Book with Adayshia', description: 'Every install is done with your hair health in mind — always.', cta: 'Book Appointment' }
        }
    },
    {
        id: '8',
        slug: 'everything-about-custom-wigs',
        category: 'styling',
        title: 'Everything You Need to Know About Custom Wigs (Before You Buy One)',
        synopsis: 'Custom wigs are a game-changer — but only when you know what you\'re getting into. Here\'s your complete beginner\'s guide from a stylist who does it every week.',
        date: 'May 10, 2026',
        authorId: 'adayshia',
        img: '/images/blog/custom-wigs.jpg',
        content: `
            <p style="margin-bottom: 1.5rem">Custom wigs are having a serious moment right now — and for good reason. They offer versatility, protection, and the ability to transform your look in minutes. But before you invest in a unit, there are a few things every woman should know. As someone who installs wigs weekly at A Deja Vu Experience, here's what I wish more clients knew from the start.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Lace Front vs. Full Lace vs. HD Lace — What's the Difference?</h3>
            <p style="margin-bottom: 1.5rem">A <strong>lace front wig</strong> has lace only along the hairline, which creates a natural-looking perimeter. It's the most popular and affordable option. A <strong>full lace wig</strong> has lace across the entire cap, which means you can part it anywhere — top, side, middle, or even pull it into a high ponytail. <strong>HD lace</strong> is an ultra-thin, barely-visible lace that melts seamlessly into all skin tones, giving the most undetectable install possible. It's what I use for my glue-down units.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">What to Expect at Your Wig Install Appointment</h3>
            <p style="margin-bottom: 1.5rem">At your install appointment, I'll prep your hair by braiding it flat against your head in a way that creates a smooth, natural-looking base. Then I'll trim your lace, customize your hairline, and either glue the wig down or secure it with wig clips depending on your lifestyle preference. I always customize the hairline with baby hair shaping to make it look like it's growing from your scalp.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">How Long Will It Last?</h3>
            <p style="margin-bottom: 1.5rem">A professionally glued-down wig install can last 2-4 weeks with proper edge care and nightly wrapping. A non-glue (grip tape or clip) install is designed to be taken on and off daily — perfect for clients who want flexibility. With proper washing and conditioning, a good quality human hair wig can last 1-2 years or more.</p>

            <h3 style="margin-top: 2rem; margin-bottom: 1rem">Ready to Get Started?</h3>
            <p style="margin-bottom: 1.5rem">Book your wig install at A Deja Vu Experience. I'll walk you through everything from what to purchase to how to care for your unit after. Your first wig install will change your life — I promise. 💕</p>
        `,
        relatedFunnel: {
            service: { categoryId: 'wigs', serviceSlug: 'wig-install-glue', title: 'Book Your Custom Wig Install', description: 'Glued, grip-taped, or clip-in — let\'s find the perfect method for your lifestyle.', cta: 'View Wig Services & Pricing' },
            product: { id: 'lace-remover', title: 'Wig Care Essentials', description: 'Keep your unit looking fresh with the right lace adhesive remover.', cta: 'Shop Wig Care' },
            stylist: { id: 'adayshia', title: 'Book with Adayshia', description: '10+ years of wig installs. Your hairline is in great hands.', cta: 'Book Now' }
        }
    }
];