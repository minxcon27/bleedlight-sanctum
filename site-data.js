(function (global) {
    const DEFAULT_ITEMS = [
        {
            id: 'cherry-heart',
            name: 'Cherry Heart',
            image: 'assets/images/cherry-heart-hero.jpg',
            images: ['assets/images/cherry-heart-hero.jpg', 'assets/images/cherry-heart-closeup.jpg'],
            description: 'A vivid expression of passion, desire, and devotion.',
            price: 180,
            materials: [
                { name: 'Gold vermeil', available: true, stock: 8 },
                { name: 'Sterling silver', available: true, stock: 4 },
                { name: 'On hold', available: false, stock: 0 }
            ],
            isProtected: true,
            styleTag: 'Devotion',
            districtId: 'ember-quarter'
        },
        {
            id: 'sacred-geoprism',
            name: 'Sacred Geoprism',
            image: 'assets/images/sacred-geoprism hero.jpg',
            images: ['assets/images/sacred-geoprism hero.jpg'],
            description: 'Geometry transformed into wearable ritual.',
            price: 210,
            materials: [
                { name: 'Gold vermeil', available: true, stock: 5 },
                { name: 'Antique bronze', available: true, stock: 3 },
                { name: 'Blackened steel', available: false, stock: 0 }
            ],
            isProtected: true,
            styleTag: 'Ceremonial',
            districtId: 'opaline-district'
        },
        {
            id: 'ember-coil',
            name: 'Ember Coil',
            image: 'assets/images/ember-coil hero.jpg',
            images: ['assets/images/ember-coil hero.jpg'],
            description: 'A little fire wrapped around the body.',
            price: 195,
            materials: [
                { name: 'Rose gold', available: true, stock: 6 },
                { name: 'Gunmetal', available: true, stock: 2 },
                { name: 'Custom finish', available: false, stock: 0 }
            ],
            isProtected: false,
            styleTag: 'Ritual',
            districtId: 'lucent-vault'
        }
    ];

    const DEFAULT_COLLECTIONS = [
        {
            id: 'opaline-visions',
            name: 'Opaline Visions',
            description: 'Iridescent geometry and fluid silhouettes forged for atmospheric transformation.',
            districtId: 'opaline-district',
            style: 'editorial',
            accent: '#d7b6ff',
            image: 'assets/images/sacred-geoprism hero.jpg',
            images: ['assets/images/sacred-geoprism hero.jpg'],
            items: [DEFAULT_ITEMS[1]]
        },
        {
            id: 'ember-devotions',
            name: 'Ember Devotions',
            description: 'Intimate, warm silhouettes sculpted for closeness, passion, and daily ritual.',
            districtId: 'ember-quarter',
            style: 'gallery',
            accent: '#f6b26b',
            image: 'assets/images/cherry-heart-hero.jpg',
            images: ['assets/images/cherry-heart-hero.jpg', 'assets/images/cherry-heart-closeup.jpg'],
            items: [DEFAULT_ITEMS[0]]
        },
        {
            id: 'sanctum-foundations',
            name: 'Sanctum Foundations',
            description: 'Core ceremonial pieces designed for precision, light, and everyday devotion.',
            districtId: 'lucent-vault',
            style: 'vault',
            accent: '#d9a63a',
            image: 'assets/images/ember-coil hero.jpg',
            images: ['assets/images/ember-coil hero.jpg'],
            items: [DEFAULT_ITEMS[2]]
        }
    ];

    const DEFAULT_DISTRICTS = [
        {
            id: 'opaline-district',
            name: 'Opaline District',
            tagline: 'Opaque radiance, surreal motion, and iridescent identity.',
            description: 'A surreal district shaped by fluid experimentation, luminous pressure, and shadowed motion.',
            lore: 'Opaline is the district of soft fracture and impossible shimmer. Here, jewelry behaves less like ornament and more like a condition of light: catching silver-veined color at the edge of black, folding brilliance into shadow, and letting the body become a vessel for atmospheric change. The pieces in this district are intentionally experimental, fluid, and sculptural, balancing experimental edges with wearable intimacy. Opaline asks the wearer to move through ambiguity and emerge with an identity that glows from within.',
            featuredImage: 'assets/images/sacred-geoprism hero.jpg',
            accent: '#d7b6ff',
            theme: {
                backgroundStart: '#0d1017',
                backgroundMid: '#1a1a2a',
                backgroundEnd: '#43304f',
                accent: '#d7b6ff',
                accentStrong: '#f0d6ff',
                glow: '#a9d4ff',
                surface: '#140e1b',
                text: '#f9f2ff',
                headingColor: '#f2d8ff',
                mutedText: '#e3d6f5',
                borderColor: '#ae82ff',
                panelBorder: '#b89cff',
                sparkleColor: '#badcff',
                sparkleOpacity: 0.9,
                sparkle: 'rgba(186, 220, 255, 0.9)'
            },
            features: [
                'Iridescent forms with surreal, fluid silhouettes',
                'Opaque contrasts and luminous transitions in motion',
                'Experimental shapes with an unmistakably premium finish'
            ],
            highlighted: true,
            active: true
        },
        {
            id: 'ember-quarter',
            name: 'The Ember Quarter',
            tagline: 'Warm devotion and lived-in ritual.',
            description: 'A district of intimate, glowing silhouettes meant to be worn close and returned to often.',
            lore: 'The Ember Quarter carries heat into everyday ritual. It trades in soft golds, slower light, and a more personal intimacy than the rest of the Sanctum. This is the district of closeness: pieces made to sit against the skin, accumulate stories, and feel like old sunlight settling into the body.',
            featuredImage: 'assets/images/ember-coil hero.jpg',
            accent: '#f6b26b',
            theme: {
                backgroundStart: '#140c08',
                backgroundMid: '#3a1d12',
                backgroundEnd: '#7b3a2d',
                accent: '#f6b26b',
                accentStrong: '#ffd8a1',
                glow: '#ffbf6b',
                surface: '#2e180f',
                text: '#fff5eb',
                headingColor: '#ffd4a6',
                mutedText: '#ffe7c2',
                borderColor: '#ff9259',
                panelBorder: '#ffbe76',
                sparkleColor: '#ffd69e',
                sparkleOpacity: 0.88,
                sparkle: 'rgba(255, 214, 158, 0.9)'
            },
            features: [
                'Gold-washed finishes and soft heat-toned metals',
                'Layered silhouettes for daily anchoring and gifting',
                'A warm, intimate mood with sculptural, wearable presence'
            ],
            highlighted: false,
            active: false
        },
        {
            id: 'lucent-vault',
            name: 'The Lucent Vault',
            tagline: 'Precision, glow, and ceremonial geometry.',
            description: 'The professional heart of the Sanctum, where structured forms meet luminous ritual detailing.',
            lore: 'In the Lucent Vault, precision is a kind of devotion. These designs are ordered, deliberate, and disciplined in their beauty, allowing geometry to carry ritual energy without excess. The district is built for collectors who want the glow of ceremony without losing clarity of form.',
            featuredImage: 'assets/images/sacred-geoprism hero.jpg',
            accent: '#d9a63a',
            theme: {
                backgroundStart: '#0d0f17',
                backgroundMid: '#201d27',
                backgroundEnd: '#53402d',
                accent: '#d9a63a',
                accentStrong: '#f8d98d',
                glow: '#ffd666',
                surface: '#161211',
                text: '#fdf4d8',
                headingColor: '#f9e5a6',
                mutedText: '#f6e6b1',
                borderColor: '#d4a54c',
                panelBorder: '#f2c25d',
                sparkleColor: '#ffffc0',
                sparkleOpacity: 0.9,
                sparkle: 'rgba(255, 255, 192, 0.9)'
            },
            features: [
                'Architectural forms with clean geometry and sacred rhythm',
                'Sharpened, collected statements for room-filling presence',
                'Curated for collectors who appreciate formal precision'
            ],
            highlighted: false,
            active: false
        }
    ];

    const DEFAULT_MATERIALS_LIBRARY = [
        {
            id: 'gold-vermeil',
            name: 'Gold vermeil',
            description: 'Warm, luminous gold plating for a soft heirloom finish.',
            photo: '',
            available: true,
            stock: 8
        },
        {
            id: 'sterling-silver',
            name: 'Sterling silver',
            description: 'Cool-toned silver with a bright, archival finish.',
            photo: '',
            available: true,
            stock: 6
        },
        {
            id: 'rose-gold',
            name: 'Rose gold',
            description: 'A soft blush-gold character for warmth and romance.',
            photo: '',
            available: true,
            stock: 5
        }
    ];

    const DEFAULT_TUTORIALS = [
        {
            id: 'ring-forming',
            title: 'Ring forming basics',
            description: 'A quick look at how I shape and size a ring from a raw sheet.',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            type: 'youtube'
        }
    ];

    const DEFAULT_BUSINESS_VIDEOS = [
        {
            id: 'studio-visit',
            title: 'Studio behind the scenes',
            description: 'A short look at the workbench, process, and the mood of the studio.',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            type: 'youtube'
        }
    ];

    const DEFAULT_THEME = {
        backgroundStart: '#1d0805',
        backgroundMid: '#4a180f',
        backgroundEnd: '#7a3f17',
        accent: '#d9a63a',
        accentStrong: '#f4d78a',
        glow: '#ffc966',
        surface: '#281108',
        text: '#f9f2e8',
        headingColor: '#f8deae',
        mutedText: '#f3e2c3',
        borderColor: '#ff82a0',
        panelBorder: '#ffac5c',
        sparkleColor: '#ffdd9b',
        sparkleOpacity: 0.9,
        sparkle: 'rgba(255, 221, 155, 0.9)',
        motionSpeed: 18,
        showSparkles: true,
        brandName: 'Bleedlight Sanctum',
        headingFont: '"Cinzel Decorative", "Cinzel", Georgia, serif',
        bodyFont: '"Manrope", "Segoe UI", sans-serif',
        cardRadius: 20
    };

    const DEFAULT_SITE_CONTENT = {
        nav: {
            metaTop: 'Jewelry',
            metaBottom: 'for the sacred'
        },
        home: {
            heroTitle: 'Bleedlight Sanctum',
            heroSubtitle: 'Jewelry forged for those who wear stories.',
            enterButtonText: 'Enter the Sanctum',
            sanctumHeading: 'The Sanctum',
            sanctumIntro: 'Welcome to the collection.',
            districtsHeading: 'Districts of the Sanctum',
            districtsIntro: 'Each zone carries its own mood, pace, and philosophy of devotion.',
            collectionsHeading: 'Collections',
            collectionsIntro: 'Discover pieces forged for those who wear stories.',
            collectionsCtaText: 'Enter the Shop',
            circleHeading: 'Enter the Circle',
            circleIntro: 'Stay connected with the Sanctum, request bespoke talismans, and support the craft.'
        },
        shop: {
            pageEyebrow: 'Curated Artifacts',
            pageTitle: 'Shop',
            pageIntro: 'Explore every collection grouped by the living district that forged it.',
            cartHeading: 'Your Vessel',
            checkoutButtonText: 'Continue to checkout',
            unassignedDistrictLabel: 'Sanctum Archive'
        },
        districtsPage: {
            pageEyebrow: 'The Sanctum Map',
            pageTitle: 'District Directory',
            pageIntro: 'Enter a district to explore the mood, lore, and jewelry tied to that living storefront experience.',
            returnButtonText: 'Return to Sanctum'
        },
        care: {
            pageTitle: 'Jewelry Care Guide',
            pageIntro: 'Keep your sacred pieces radiant, protected, and ready for your next ritual.',
            cards: [
                {
                    title: 'Daily wear',
                    body: 'Remove your jewelry before swimming, showering, or applying lotions, perfumes, and oils. Fragrance, sweat, and moisture can dull the finish over time.'
                },
                {
                    title: 'Storage',
                    body: 'Keep each piece in a dry, soft pouch or jewelry box away from direct sunlight and humidity. Storing pieces separately helps prevent scratches and tangling.'
                },
                {
                    title: 'Cleaning',
                    body: 'Use a soft, lint-free cloth to gently polish your jewelry after wearing. For a deeper clean, use lukewarm water and a very mild soap, then dry completely before storing.'
                },
                {
                    title: 'Gold vermeil & plated finishes',
                    body: 'These finishes are beautiful but more delicate than solid metal. Avoid harsh chemicals, abrasive cloths, and repeated contact with water or body products.'
                },
                {
                    title: 'Metal care',
                    body: 'Silver and bronze alloys can naturally patina over time. If you love that aged look, let it develop naturally. If you prefer shine, polish gently with a soft cloth.'
                },
                {
                    title: 'When in doubt',
                    body: 'Give each piece a quick wipe after wear and store it somewhere cool and dry. Thoughtful care keeps your sanctuary pieces glowing beautifully for years.'
                }
            ]
        },
        about: {
            pageTitle: 'The Maker',
            intro: 'Welcome to Bleedlight Sanctum! My name is Mye Bryant, and I am the creator behind this handcrafted jewelry collection. Each piece is designed with care and attention to detail, reflecting my passion for storytelling through wearable art.',
            aboutHeading: 'About Me',
            aboutBody: 'I have been creating jewelry for over 5 years, drawing inspiration from nature, mythology, personal transformations, and the stories that shape our lives. Each piece is crafted with special attention and charged with good intentions.',
            storyHeading: 'Our Story',
            storyBody: 'Bleedlight Sanctum was born out of a desire to create jewelry that goes beyond aesthetics, offering a deeper connection to the wearer. Most items are one of a kind and the community around them shapes the realm.',
            supportHeading: 'How to Support',
            supportBody: 'You can purchase collections directly from the Shop, commission a custom piece through Enter the Circle, share our work, or support the studio directly.'
        },
        contact: {
            pageTitle: 'Enter the Circle',
            intro: 'Have a special request, custom ritual jewelry idea, or bespoke sizing vision? Share your concept below — every message is delivered to our studio ledger and routed to bleedlightsanctum@gmail.com.',
            businessEmail: 'bleedlightsanctum@gmail.com',
            formHeading: 'Commission & Special Request',
            formIntro: 'Tell us the story, metal, district mood, or talisman you want forged.',
            submitLabel: 'Send to the Sanctum',
            loreConfirmation: 'The Sanctum has received your message. Your vision has been inscribed in our archive and dispatched to bleedlightsanctum@gmail.com — we will be in touch shortly.',
            socials: [
                {
                    id: 'instagram',
                    label: 'Instagram',
                    handle: '@bleedlight.sanctum',
                    url: 'https://www.instagram.com/bleedlight.sanctum/'
                },
                {
                    id: 'youtube',
                    label: 'YouTube',
                    handle: '@bleedlightsanctum',
                    url: 'https://www.youtube.com/@bleedlightsanctum'
                }
            ],
            supportOptions: [
                {
                    id: 'support-shop',
                    title: 'Collect from the Shop',
                    description: 'Acquire finished ritual artifacts directly from our living districts.',
                    url: 'shop.html',
                    buttonText: 'Browse the Shop'
                },
                {
                    id: 'support-cashapp',
                    title: 'Support via Cash App',
                    description: 'Send direct studio patronage or custom deposit tips to $Bleedlightsanctum.',
                    url: 'https://cash.app/$Bleedlightsanctum',
                    buttonText: 'Open Cash App'
                },
                {
                    id: 'support-venmo',
                    title: 'Support via Venmo',
                    description: 'Contribute toward raw metals, stones, and studio forging.',
                    url: 'https://venmo.com/',
                    buttonText: 'Open Venmo'
                }
            ]
        },
        checkout: {
            pageTitle: 'Checkout',
            summaryHeading: 'Order summary',
            placeOrderText: 'Place order',
            paymentOptions: [
                {
                    id: 'credit-card',
                    label: 'Credit card',
                    handle: 'Card Checkout',
                    url: 'https://stripe.com',
                    instructions: 'Enter your card details or use the external checkout link to complete your ritual order.',
                    enabled: true
                },
                {
                    id: 'cash-app',
                    label: 'Cash App',
                    handle: '$Bleedlightsanctum',
                    url: 'https://cash.app/$Bleedlightsanctum',
                    instructions: 'Send the payment to $Bleedlightsanctum and include your order name or email in the note.',
                    enabled: true
                },
                {
                    id: 'venmo',
                    label: 'Venmo',
                    handle: '@BleedlightSanctum',
                    url: 'https://venmo.com/',
                    instructions: 'Tap Open Venmo to send your total and include your order email in the note.',
                    enabled: true
                },
                {
                    id: 'bank-transfer',
                    label: 'Bank transfer',
                    handle: 'Direct Transfer',
                    url: 'mailto:bleedlightsanctum@gmail.com?subject=Bleedlight%20Sanctum%20Bank%20Transfer%20Order',
                    instructions: 'Submit your order and we will send invoice & transfer routing instructions to your email.',
                    enabled: true
                }
            ]
        }
    };

    const STORAGE_KEY = 'bleedlight-sanctum-items';
    const COLLECTION_KEY = 'bleedlight-sanctum-collections';
    const DISTRICT_KEY = 'bleedlight-sanctum-districts';
    const THEME_KEY = 'bleedlight-sanctum-theme';
    const SITE_CONTENT_KEY = 'bleedlight-site-content';
    const REQUESTS_KEY = 'bleedlight-requests';
    const OWNER_PASSWORD_KEY = 'bleedlight-owner-password';
    const OWNER_PASSWORD = 'BleedlightSanctum1027';

    function toHexColor(value, fallbackHex = '#d9a63a') {
        const raw = String(value || '').trim();
        if (/^#[0-9a-fA-F]{6}$/.test(raw)) {
            return raw.toLowerCase();
        }
        if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
            const r = raw[1];
            const g = raw[2];
            const b = raw[3];
            return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
        }
        const rgbaMatch = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
        if (rgbaMatch) {
            const toHex = (n) => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, '0');
            return `#${toHex(rgbaMatch[1])}${toHex(rgbaMatch[2])}${toHex(rgbaMatch[3])}`;
        }
        return fallbackHex;
    }

    function hexToRgba(hexValue, alpha = 1) {
        const hex = toHexColor(hexValue, '#ffffff').slice(1);
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const safeAlpha = Math.max(0, Math.min(1, Number.isFinite(Number(alpha)) ? Number(alpha) : 1));
        return `rgba(${r}, ${g}, ${b}, ${safeAlpha})`;
    }

    function broadcastSync(scope = 'all') {
        if (typeof global.BroadcastChannel === 'function') {
            try {
                const channel = new global.BroadcastChannel('bleedlight-sanctum-sync');
                channel.postMessage({ scope, timestamp: Date.now() });
                channel.close();
            } catch (error) {
                // Ignore BroadcastChannel errors in restricted contexts.
            }
        }
    }

    let pendingSyncPromises = [];
    function queueBackendSync(url, method, payload) {
        if (typeof global.fetch !== 'function' || typeof window === 'undefined') {
            return Promise.resolve(null);
        }

        const promise = global.fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
            .then((res) => (res && res.ok ? res.json().catch(() => null) : null))
            .catch(() => null);

        pendingSyncPromises.push(promise);
        promise.finally(() => {
            pendingSyncPromises = pendingSyncPromises.filter((item) => item !== promise);
        });
        return promise;
    }

    async function flushBackendSync() {
        if (!pendingSyncPromises.length) {
            return;
        }
        await Promise.allSettled([...pendingSyncPromises]);
    }

    function normaliseMaterial(material) {
        if (typeof material === 'string') {
            const trimmed = material.trim();
            if (!trimmed) {
                return { name: 'Classic', available: true, stock: 999 };
            }

            const soldOut = /sold out|unavailable|out of stock|not available/i.test(trimmed);
            const cleanedName = trimmed.replace(/\s*\(([^)]+)\)\s*$/, '').trim();
            return {
                name: cleanedName || 'Classic',
                available: !soldOut,
                stock: soldOut ? 0 : 999
            };
        }

        const fallback = { name: 'Classic', available: true, stock: 999 };
        const source = material || {};
        const name = String(source.name || fallback.name).trim() || fallback.name;
        const stock = Number(source.stock);
        const available = source.available !== undefined ? Boolean(source.available) : true;

        return {
            name,
            available: available && (Number.isFinite(stock) ? stock > 0 : true),
            stock: Number.isFinite(stock) ? Math.max(0, stock) : 999
        };
    }

    function normaliseMaterialList(materials) {
        if (typeof materials === 'string') {
            const parsed = materials
                .split(',')
                .map((entry) => entry.trim())
                .filter(Boolean)
                .map((entry) => {
                    const soldOut = /sold out|unavailable|out of stock|not available/i.test(entry);
                    const name = entry.replace(/\s*\(([^)]+)\)\s*$/, '').trim() || 'Classic';
                    return { name, available: !soldOut, stock: soldOut ? 0 : 999 };
                });

            return parsed.length ? parsed.map(normaliseMaterial) : [{ name: 'Classic', available: true, stock: 999 }];
        }

        if (!Array.isArray(materials) || !materials.length) {
            return [{ name: 'Classic', available: true, stock: 999 }];
        }

        return materials.map(normaliseMaterial);
    }

    function normaliseTheme(theme) {
        const baseTheme = getDefaultTheme();
        const nextTheme = { ...baseTheme, ...(theme || {}) };
        const sparkleColor = toHexColor(nextTheme.sparkleColor || nextTheme.sparkle, baseTheme.sparkleColor);
        const sparkleOpacity = Number.isFinite(Number(nextTheme.sparkleOpacity))
            ? Math.max(0, Math.min(1, Number(nextTheme.sparkleOpacity)))
            : baseTheme.sparkleOpacity;

        return {
            backgroundStart: toHexColor(nextTheme.backgroundStart, baseTheme.backgroundStart),
            backgroundMid: toHexColor(nextTheme.backgroundMid, baseTheme.backgroundMid),
            backgroundEnd: toHexColor(nextTheme.backgroundEnd, baseTheme.backgroundEnd),
            accent: toHexColor(nextTheme.accent, baseTheme.accent),
            accentStrong: toHexColor(nextTheme.accentStrong, baseTheme.accentStrong),
            glow: toHexColor(nextTheme.glow, baseTheme.glow),
            surface: toHexColor(nextTheme.surface, baseTheme.surface),
            text: toHexColor(nextTheme.text, baseTheme.text),
            headingColor: toHexColor(nextTheme.headingColor, baseTheme.headingColor),
            mutedText: toHexColor(nextTheme.mutedText, baseTheme.mutedText),
            borderColor: toHexColor(nextTheme.borderColor, baseTheme.borderColor),
            panelBorder: toHexColor(nextTheme.panelBorder, baseTheme.panelBorder),
            sparkleColor,
            sparkleOpacity,
            sparkle: hexToRgba(sparkleColor, sparkleOpacity),
            motionSpeed: Number(nextTheme.motionSpeed) || baseTheme.motionSpeed,
            showSparkles: Boolean(nextTheme.showSparkles !== false),
            brandName: String(nextTheme.brandName || baseTheme.brandName),
            headingFont: String(nextTheme.headingFont || baseTheme.headingFont),
            bodyFont: String(nextTheme.bodyFont || baseTheme.bodyFont),
            cardRadius: Number.isFinite(Number(nextTheme.cardRadius)) ? Math.max(4, Math.min(36, Number(nextTheme.cardRadius))) : baseTheme.cardRadius
        };
    }

    function normaliseImageList(value) {
        if (Array.isArray(value)) {
            return value
                .map((entry) => String(entry || '').trim())
                .filter(Boolean)
                .slice(0, 12);
        }

        const direct = String(value || '').trim();
        return direct ? [direct] : [];
    }

    function normaliseItem(item, index) {
        const imageList = normaliseImageList(item && item.images)
            .concat(normaliseImageList(item && item.image))
            .filter((value, position, array) => array.indexOf(value) === position)
            .slice(0, 12);

        const notes = Array.isArray(item && item.craftsmanshipNotes)
            ? item.craftsmanshipNotes.map((entry) => String(entry || '').trim()).filter(Boolean)
            : [];

        return {
            id: String(item && item.id ? item.id : 'item-' + index),
            name: String(item && item.name ? item.name : 'Untitled piece'),
            image: imageList[0] || 'assets/images/placeholder.jpg',
            images: imageList.length ? imageList : ['assets/images/placeholder.jpg'],
            description: String(item && item.description ? item.description : 'A handcrafted piece for the Sanctum.'),
            price: Number(item && item.price ? item.price : 0),
            materials: normaliseMaterialList(item && item.materials),
            isProtected: Boolean(item && item.isProtected),
            conceptNote: String(item && item.conceptNote ? item.conceptNote : 'Protected concept'),
            styleTag: String(item && item.styleTag ? item.styleTag : 'Ritual'),
            districtId: String(item && item.districtId ? item.districtId : ''),
            craftsmanshipNotes: notes.length ? notes : [
                'Crafted for everyday devotion',
                'Luxury finish with a refined, warm glow',
                'Complimentary gift wrapping on selected pieces'
            ]
        };
    }

    function normaliseCollection(collection, index) {
        const items = Array.isArray(collection && collection.items) ? collection.items : [];
        const fallbackDistrict = index === 0 ? 'opaline-district' : index === 1 ? 'ember-quarter' : 'lucent-vault';
        return {
            id: String(collection && collection.id ? collection.id : 'collection-' + index),
            name: String(collection && collection.name ? collection.name : 'New collection'),
            description: String(collection && collection.description ? collection.description : 'Describe your next collection.'),
            districtId: String(collection && collection.districtId !== undefined ? collection.districtId : fallbackDistrict),
            style: String(collection && collection.style ? collection.style : 'editorial'),
            accent: toHexColor(collection && collection.accent, '#d9a63a'),
            image: String(collection && collection.image ? collection.image : (items[0] && items[0].image) || 'assets/images/placeholder.jpg'),
            images: normaliseImageList(collection && collection.images).length ? normaliseImageList(collection && collection.images) : (items.length ? [items[0].image || 'assets/images/placeholder.jpg'] : ['assets/images/placeholder.jpg']),
            items: items.map((item, itemIndex) => normaliseItem(item, itemIndex))
        };
    }

    function normaliseDistrict(district, index = 0) {
        const source = district && typeof district === 'object' ? district : {};
        const features = Array.isArray(source.features) ? source.features : [];
        const featureList = features.length ? features.map((feature) => String(feature || '').trim()).filter(Boolean) : [
            'Hand-finished details',
            'Small-batch craftsmanship',
            'A ritual-focused design language'
        ];

        const nextTheme = typeof source.theme === 'object' && source.theme ? source.theme : {};
        const accentHex = toHexColor(nextTheme.accent || source.accent, '#d9a63a');
        const sparkleColor = toHexColor(nextTheme.sparkleColor || nextTheme.sparkle, '#ffdd9b');
        const sparkleOpacity = Number.isFinite(Number(nextTheme.sparkleOpacity))
            ? Math.max(0, Math.min(1, Number(nextTheme.sparkleOpacity)))
            : 0.88;

        return {
            id: String(source.id || `district-${index + 1}`),
            name: String(source.name || `District ${index + 1}`).trim() || `District ${index + 1}`,
            tagline: String(source.tagline || 'A living sanctuary of craft').trim() || 'A living sanctuary of craft',
            description: String(source.description || 'A curated district experience for the Sanctum.').trim() || 'A curated district experience for the Sanctum.',
            lore: String(source.lore || source.copy || source.story || '').trim(),
            featuredImage: String(source.featuredImage || source.image || 'assets/images/placeholder.jpg').trim() || 'assets/images/placeholder.jpg',
            accent: accentHex,
            features: featureList.slice(0, 6),
            highlighted: Boolean(source.highlighted),
            active: Boolean(source.active) || (index === 0 && !Array.isArray(source.id)),
            theme: {
                backgroundStart: toHexColor(nextTheme.backgroundStart, '#1d0805'),
                backgroundMid: toHexColor(nextTheme.backgroundMid, '#4a180f'),
                backgroundEnd: toHexColor(nextTheme.backgroundEnd, '#7a3f17'),
                accent: accentHex,
                accentStrong: toHexColor(nextTheme.accentStrong, '#f4d78a'),
                glow: toHexColor(nextTheme.glow, '#ffc966'),
                surface: toHexColor(nextTheme.surface, '#281108'),
                text: toHexColor(nextTheme.text, '#f9f2e8'),
                headingColor: toHexColor(nextTheme.headingColor, '#f8deae'),
                mutedText: toHexColor(nextTheme.mutedText, '#f3e2c3'),
                borderColor: toHexColor(nextTheme.borderColor, '#ff82a0'),
                panelBorder: toHexColor(nextTheme.panelBorder, '#ffac5c'),
                sparkleColor,
                sparkleOpacity,
                sparkle: hexToRgba(sparkleColor, sparkleOpacity)
            }
        };
    }

    function normaliseSiteContent(content) {
        const base = getDefaultSiteContent();
        const incoming = content && typeof content === 'object' ? content : {};

        return {
            nav: { ...base.nav, ...(incoming.nav || {}) },
            home: { ...base.home, ...(incoming.home || {}) },
            shop: { ...base.shop, ...(incoming.shop || {}) },
            districtsPage: { ...base.districtsPage, ...(incoming.districtsPage || {}) },
            care: {
                ...base.care,
                ...(incoming.care || {}),
                cards: Array.isArray(incoming.care && incoming.care.cards) && incoming.care.cards.length
                    ? incoming.care.cards.map((card) => ({
                        title: String(card && card.title ? card.title : 'Care note'),
                        body: String(card && card.body ? card.body : '')
                    }))
                    : base.care.cards
            },
            about: { ...base.about, ...(incoming.about || {}) },
            contact: {
                ...base.contact,
                ...(incoming.contact || {}),
                businessEmail: String((incoming.contact && incoming.contact.businessEmail) || base.contact.businessEmail || 'bleedlightsanctum@gmail.com'),
                socials: Array.isArray(incoming.contact && incoming.contact.socials) && incoming.contact.socials.length
                    ? incoming.contact.socials.map((s, idx) => ({
                        id: String(s && s.id ? s.id : `social-${idx + 1}`),
                        label: String(s && s.label ? s.label : 'Social'),
                        handle: String(s && s.handle ? s.handle : ''),
                        url: String(s && s.url ? s.url : '#')
                    }))
                    : base.contact.socials,
                supportOptions: Array.isArray(incoming.contact && incoming.contact.supportOptions) && incoming.contact.supportOptions.length
                    ? incoming.contact.supportOptions.map((opt, idx) => ({
                        id: String(opt && opt.id ? opt.id : `support-${idx + 1}`),
                        title: String(opt && opt.title ? opt.title : 'Support'),
                        description: String(opt && opt.description ? opt.description : ''),
                        url: String(opt && opt.url ? opt.url : '#'),
                        buttonText: String(opt && opt.buttonText ? opt.buttonText : 'Support')
                    }))
                    : base.contact.supportOptions
            },
            checkout: {
                ...base.checkout,
                ...(incoming.checkout || {}),
                paymentOptions: Array.isArray(incoming.checkout && incoming.checkout.paymentOptions) && incoming.checkout.paymentOptions.length
                    ? incoming.checkout.paymentOptions.map((opt, idx) => ({
                        id: String(opt && opt.id ? opt.id : `payment-${idx + 1}`),
                        label: String(opt && opt.label ? opt.label : 'Payment'),
                        handle: String(opt && opt.handle ? opt.handle : ''),
                        url: String(opt && opt.url ? opt.url : ''),
                        instructions: String(opt && opt.instructions ? opt.instructions : ''),
                        enabled: opt && opt.enabled !== false
                    }))
                    : base.checkout.paymentOptions
            }
        };
    }

    function normaliseCollections(collections) {
        if (!Array.isArray(collections) || !collections.length) {
            return getDefaultCollections();
        }

        return collections.map(normaliseCollection);
    }

    function normaliseCatalog(items) {
        if (!Array.isArray(items)) {
            return getDefaultCatalog();
        }

        return items.map(normaliseItem);
    }

    function flattenCollectionItems(collections) {
        const collectionList = Array.isArray(collections) ? collections : getDefaultCollections();
        return collectionList.reduce((allItems, collection) => {
            const list = Array.isArray(collection && collection.items) ? collection.items : [];
            return allItems.concat(list.map((item) => normaliseItem(item, allItems.length)));
        }, []);
    }

    function getDefaultSiteContent() {
        return normaliseSiteContent(DEFAULT_SITE_CONTENT);
    }

    function getSiteContent() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultSiteContent();
        }

        const saved = global.localStorage.getItem(SITE_CONTENT_KEY);
        if (!saved) {
            global.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(getDefaultSiteContent()));
            return getDefaultSiteContent();
        }

        try {
            return normaliseSiteContent(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(getDefaultSiteContent()));
            return getDefaultSiteContent();
        }
    }

    function saveSiteContent(content) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultSiteContent();
        }

        const normalised = normaliseSiteContent(content);
        global.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/site-content', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(normalised)
            }).catch(() => {});
        }
        return normalised;
    }

    function getRequests() {
        if (typeof global.localStorage === 'undefined') {
            return [];
        }

        const saved = global.localStorage.getItem(REQUESTS_KEY);
        if (!saved) {
            return [];
        }

        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function saveRequests(requests) {
        if (typeof global.localStorage === 'undefined') {
            return [];
        }

        const next = Array.isArray(requests) ? requests : [];
        global.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ requests: next })
            }).catch(() => {});
        }
        return next;
    }

    function addRequest(reqData) {
        const current = getRequests();
        const newReq = {
            id: `request-${Date.now()}`,
            name: String(reqData.name || 'Anonymous traveler').trim(),
            email: String(reqData.email || '').trim(),
            requestType: String(reqData.requestType || 'Custom jewelry request').trim(),
            districtMood: String(reqData.districtMood || 'General Sanctum').trim(),
            budget: String(reqData.budget || '').trim(),
            message: String(reqData.message || '').trim(),
            attachment: String(reqData.attachment || '').trim(),
            targetEmail: 'bleedlightsanctum@gmail.com',
            status: 'unread',
            createdAt: new Date().toISOString()
        };

        const updated = [newReq, ...current];
        saveRequests(updated);
        return newReq;
    }

    function getUploads() {
        if (typeof global.localStorage === 'undefined') {
            return [];
        }

        const saved = global.localStorage.getItem('bleedlight-uploads');
        if (!saved) {
            return [];
        }

        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function addUpload(uploadItem) {
        const current = getUploads();
        const updated = [uploadItem, ...current];
        if (typeof global.localStorage !== 'undefined') {
            global.localStorage.setItem('bleedlight-uploads', JSON.stringify(updated));
        }
        return updated;
    }

    function getDefaultCollections() {
        return DEFAULT_COLLECTIONS.map((collection, index) => normaliseCollection(collection, index));
    }

    function getDefaultDistricts() {
        return DEFAULT_DISTRICTS.map((district, index) => normaliseDistrict(district, index));
    }

    function getDefaultTheme() {
        return { ...DEFAULT_THEME };
    }

    function normaliseMaterialEntry(entry, index = 0) {
        const source = entry && typeof entry === 'object' ? entry : {};
        return {
            id: String(source.id || source.name || `material-${index + 1}`),
            name: String(source.name || 'Classic').trim() || 'Classic',
            description: String(source.description || ''),
            photo: String(source.photo || ''),
            available: source.available !== false,
            stock: Number.isFinite(Number(source.stock)) ? Math.max(0, Number(source.stock)) : 999
        };
    }

    function normaliseMaterialLibrary(entries) {
        const list = Array.isArray(entries) ? entries : DEFAULT_MATERIALS_LIBRARY;
        return list.map((entry, index) => normaliseMaterialEntry(entry, index));
    }

    function normaliseVideoEntry(entry, index = 0) {
        const source = entry && typeof entry === 'object' ? entry : {};
        const url = String(source.url || '').trim();
        return {
            id: String(source.id || source.title || `video-${index + 1}`),
            title: String(source.title || 'Untitled video'),
            description: String(source.description || ''),
            url,
            type: String(source.type || (url.includes('youtube') || url.includes('youtu.be') ? 'youtube' : 'video')),
            poster: String(source.poster || '')
        };
    }

    function normaliseVideoLibrary(entries, fallback) {
        const list = Array.isArray(entries) ? entries : fallback;
        return list.map((entry, index) => normaliseVideoEntry(entry, index));
    }

    function getDefaultMaterialsLibrary() {
        return DEFAULT_MATERIALS_LIBRARY.map(normaliseMaterialEntry);
    }

    function getDefaultTutorials() {
        return DEFAULT_TUTORIALS.map((entry, index) => normaliseVideoEntry(entry, index));
    }

    function getDefaultBusinessVideos() {
        return DEFAULT_BUSINESS_VIDEOS.map((entry, index) => normaliseVideoEntry(entry, index));
    }

    function getCollections() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultCollections();
        }

        const saved = global.localStorage.getItem(COLLECTION_KEY);
        if (!saved) {
            global.localStorage.setItem(COLLECTION_KEY, JSON.stringify(getDefaultCollections()));
            return getDefaultCollections();
        }

        try {
            return normaliseCollections(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem(COLLECTION_KEY, JSON.stringify(getDefaultCollections()));
            return getDefaultCollections();
        }
    }

    function getDistricts() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultDistricts();
        }

        const key = 'bleedlight-sanctum-districts';
        const saved = global.localStorage.getItem(key);
        if (!saved) {
            global.localStorage.setItem(key, JSON.stringify(getDefaultDistricts()));
            return getDefaultDistricts();
        }

        try {
            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed) || !parsed.length) {
                return getDefaultDistricts();
            }
            return parsed.map((district, index) => normaliseDistrict(district, index));
        } catch (error) {
            global.localStorage.setItem(key, JSON.stringify(getDefaultDistricts()));
            return getDefaultDistricts();
        }
    }

    function saveDistricts(districts) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultDistricts();
        }

        const key = 'bleedlight-sanctum-districts';
        const normalised = Array.isArray(districts) && districts.length
            ? districts.map((district, index) => normaliseDistrict(district, index))
            : getDefaultDistricts();
        global.localStorage.setItem(key, JSON.stringify(normalised));
        return normalised;
    }

    function saveCollections(collections) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultCollections();
        }

        const normalised = normaliseCollections(collections);
        global.localStorage.setItem(COLLECTION_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/collections', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(normalised)
            }).catch(() => {});
        }
        return normalised;
    }

    function getCatalog() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultCatalog();
        }

        const collections = getCollections();
        const flattened = flattenCollectionItems(collections);
        if (flattened.length) {
            return flattened;
        }

        const savedData = global.localStorage.getItem(STORAGE_KEY);
        if (!savedData) {
            global.localStorage.setItem(STORAGE_KEY, JSON.stringify(getDefaultCatalog()));
            return getDefaultCatalog();
        }

        try {
            const parsed = JSON.parse(savedData);
            return normaliseCatalog(parsed);
        } catch (error) {
            global.localStorage.setItem(STORAGE_KEY, JSON.stringify(getDefaultCatalog()));
            return getDefaultCatalog();
        }
    }

    function getProductById(itemId) {
        if (!itemId) {
            return null;
        }

        const catalog = getCatalog();
        return catalog.find((item) => String(item && item.id) === String(itemId)) || null;
    }

    function saveCatalog(items) {
        if (typeof global.localStorage === 'undefined') {
            return;
        }

        const normalised = normaliseCatalog(items);
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/catalog', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(normalised)
            }).catch(() => {});
        }
        return normalised;
    }

    function getTheme() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultTheme();
        }

        const saved = global.localStorage.getItem(THEME_KEY);
        if (!saved) {
            global.localStorage.setItem(THEME_KEY, JSON.stringify(getDefaultTheme()));
            return getDefaultTheme();
        }

        try {
            return normaliseTheme(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem(THEME_KEY, JSON.stringify(getDefaultTheme()));
            return getDefaultTheme();
        }
    }

    function saveTheme(theme) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultTheme();
        }

        const normalised = normaliseTheme(theme);
        global.localStorage.setItem(THEME_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/theme', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(normalised)
            }).catch(() => {});
        }
        return normalised;
    }

    function getMaterialsLibrary() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultMaterialsLibrary();
        }

        const saved = global.localStorage.getItem('bleedlight-materials-library');
        if (!saved) {
            global.localStorage.setItem('bleedlight-materials-library', JSON.stringify(getDefaultMaterialsLibrary()));
            return getDefaultMaterialsLibrary();
        }

        try {
            return normaliseMaterialLibrary(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem('bleedlight-materials-library', JSON.stringify(getDefaultMaterialsLibrary()));
            return getDefaultMaterialsLibrary();
        }
    }

    function saveMaterialsLibrary(entries) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultMaterialsLibrary();
        }

        const normalised = normaliseMaterialLibrary(entries);
        global.localStorage.setItem('bleedlight-materials-library', JSON.stringify(normalised));
        return normalised;
    }

    function getTutorialVideos() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultTutorials();
        }

        const saved = global.localStorage.getItem('bleedlight-tutorial-videos');
        if (!saved) {
            global.localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(getDefaultTutorials()));
            return getDefaultTutorials();
        }

        try {
            return normaliseVideoLibrary(JSON.parse(saved), getDefaultTutorials());
        } catch (error) {
            global.localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(getDefaultTutorials()));
            return getDefaultTutorials();
        }
    }

    function saveTutorialVideos(entries) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultTutorials();
        }

        const normalised = normaliseVideoLibrary(entries, getDefaultTutorials());
        global.localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(normalised));
        return normalised;
    }

    function getBusinessVideos() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultBusinessVideos();
        }

        const saved = global.localStorage.getItem('bleedlight-business-videos');
        if (!saved) {
            global.localStorage.setItem('bleedlight-business-videos', JSON.stringify(getDefaultBusinessVideos()));
            return getDefaultBusinessVideos();
        }

        try {
            return normaliseVideoLibrary(JSON.parse(saved), getDefaultBusinessVideos());
        } catch (error) {
            global.localStorage.setItem('bleedlight-business-videos', JSON.stringify(getDefaultBusinessVideos()));
            return getDefaultBusinessVideos();
        }
    }

    function saveBusinessVideos(entries) {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultBusinessVideos();
        }

        const normalised = normaliseVideoLibrary(entries, getDefaultBusinessVideos());
        global.localStorage.setItem('bleedlight-business-videos', JSON.stringify(normalised));
        return normalised;
    }

    function getOwnerPassword() {
        if (typeof global.localStorage === 'undefined') {
            return OWNER_PASSWORD;
        }

        const stored = global.localStorage.getItem(OWNER_PASSWORD_KEY);
        return stored ? String(stored) : OWNER_PASSWORD;
    }

    function setOwnerPassword(nextPassword) {
        if (typeof global.localStorage === 'undefined') {
            return OWNER_PASSWORD;
        }

        const value = String(nextPassword || '').trim();
        if (!value) {
            return getOwnerPassword();
        }

        global.localStorage.setItem(OWNER_PASSWORD_KEY, value);
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            global.fetch('/api/owner-password', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ownerPassword: value })
            }).catch(() => {});
        }
        return value;
    }

    const api = {
        STORAGE_KEY,
        COLLECTION_KEY,
        THEME_KEY,
        OWNER_PASSWORD_KEY,
        OWNER_PASSWORD,
        DEFAULT_ITEMS,
        DEFAULT_COLLECTIONS,
        DEFAULT_DISTRICTS,
        DEFAULT_MATERIALS_LIBRARY,
        DEFAULT_TUTORIALS,
        DEFAULT_BUSINESS_VIDEOS,
        DEFAULT_THEME,
        normaliseCatalog,
        normaliseCollections,
        normaliseCollection,
        normaliseDistrict,
        normaliseItem,
        normaliseTheme,
        normaliseMaterial,
        normaliseMaterialList,
        normaliseMaterialEntry,
        normaliseMaterialLibrary,
        normaliseVideoEntry,
        normaliseVideoLibrary,
        flattenCollectionItems,
        getDefaultCatalog,
        getDefaultCollections,
        getDefaultDistricts,
        getDefaultMaterialsLibrary,
        getDefaultTutorials,
        getDefaultBusinessVideos,
        getDefaultTheme,
        getCollections,
        getDistricts,
        saveDistricts,
        saveCollections,
        getCatalog,
        getProductById,
        saveCatalog,
        getTheme,
        saveTheme,
        getMaterialsLibrary,
        saveMaterialsLibrary,
        getTutorialVideos,
        saveTutorialVideos,
        getBusinessVideos,
        saveBusinessVideos,
        getOwnerPassword,
        setOwnerPassword
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }

    global.BleedlightData = api;
})(typeof window !== 'undefined' ? window : globalThis);
