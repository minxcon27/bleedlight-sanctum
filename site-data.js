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
            highlighted: false,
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
            active: true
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
            active: true
        },
        {
            id: 'nocturne-atelier',
            name: 'The Nocturne Atelier',
            tagline: 'Midnight metal, shadowed stone, and ceremonial restraint.',
            description: 'A darkwork district where blackened surfaces and hard geometry become intimate objects.',
            lore: 'The Nocturne Atelier is shaped after the hour when the workbench becomes a private stage. Oxidized silver, deep shadows, and sharp silhouettes turn jewelry into an artifact that feels discovered rather than displayed.',
            featuredImage: 'assets/images/cherry-heart-closeup.jpg',
            accent: '#d7c1a1',
            theme: {
                backgroundStart: '#08090d', backgroundMid: '#17151d', backgroundEnd: '#34313a',
                accent: '#d7c1a1', accentStrong: '#f1dfbd', glow: '#bfc8d1',
                surface: 'rgba(12, 12, 16, 0.78)', text: '#f7f3e9', headingColor: '#efe2c5',
                mutedText: 'rgba(236, 230, 216, 0.82)', borderColor: 'rgba(194, 189, 178, 0.48)',
                panelBorder: 'rgba(220, 203, 169, 0.38)', sparkle: 'rgba(224, 235, 242, 0.92)'
            },
            features: ['Blackened and burnished finishes', 'Architectural midnight silhouettes', 'Stone and metal in controlled contrast'],
            highlighted: false, active: true
        },
        {
            id: 'verdant-reliquary',
            name: 'The Verdant Reliquary',
            tagline: 'Living patina, botanical memory, and untamed form.',
            description: 'A botanical district built around organic growth, aged copper, and layered green light.',
            lore: 'The Verdant Reliquary imagines craft as something alive: a surface that changes, gathers memory, and refuses perfect symmetry. Mossed copper, carved contours, and seeds of irregular detail give each object the feeling of having emerged from a secret garden.',
            featuredImage: 'assets/images/ember-coil hero.jpg',
            accent: '#b6c99a',
            theme: {
                backgroundStart: '#08110d', backgroundMid: '#183527', backgroundEnd: '#58705a',
                accent: '#b6c99a', accentStrong: '#dde8c3', glow: '#9fd0a2',
                surface: 'rgba(10, 30, 21, 0.76)', text: '#f4f7ec', headingColor: '#dfeabf',
                mutedText: 'rgba(226, 235, 210, 0.82)', borderColor: 'rgba(157, 192, 150, 0.48)',
                panelBorder: 'rgba(183, 205, 158, 0.38)', sparkle: 'rgba(205, 236, 181, 0.9)'
            },
            features: ['Organic, asymmetrical contours', 'Patina and botanical influence', 'Small-batch nature-inspired silhouettes'],
            highlighted: false, active: true
        },
        {
            id: 'glasswork-crown',
            name: 'The Glasswork Crown',
            tagline: 'Prismatic structure, clear pressure, and radiant edge.',
            description: 'A luminous district for faceted forms and jewelry that refracts every shift of light.',
            lore: 'At the Glasswork Crown, precision becomes atmosphere. Transparent planes, mirrored edges, and measured reflection create pieces that feel both weightless and monumental.',
            featuredImage: 'assets/images/sacred-geoprism hero.jpg',
            accent: '#9edbec',
            theme: {
                backgroundStart: '#09131a', backgroundMid: '#17333f', backgroundEnd: '#52727b',
                accent: '#9edbec', accentStrong: '#d6f6ff', glow: '#78d1e7',
                surface: 'rgba(11, 30, 39, 0.76)', text: '#effcff', headingColor: '#d2f3f7',
                mutedText: 'rgba(216, 240, 244, 0.82)', borderColor: 'rgba(143, 207, 220, 0.48)',
                panelBorder: 'rgba(177, 225, 234, 0.38)', sparkle: 'rgba(205, 249, 255, 0.92)'
            },
            features: ['Faceted and refractive forms', 'Clear, ice, and pale-metal finishes', 'Light-responsive statements'],
            highlighted: false, active: true
        },
        {
            id: 'celestial-forge',
            name: 'The Celestial Forge',
            tagline: 'Orbiting gold, star-cut rhythm, and sculpted radiance.',
            description: 'A radiant district shaped by cosmic proportion, measured orbit, and warm metal light.',
            lore: 'The Celestial Forge follows constellations: rings of gold, star-cut planes, and circular structures that seem to hold motion after the hand releases them. It is ceremonial jewelry with an astronomical sense of scale.',
            featuredImage: 'assets/images/sacred-geoprism hero.jpg',
            accent: '#e8bd65',
            theme: {
                backgroundStart: '#100d1c', backgroundMid: '#30264d', backgroundEnd: '#806044', accent: '#e8bd65', accentStrong: '#fff0ad', glow: '#ffd978',
                surface: 'rgba(29, 22, 48, 0.76)', text: '#fffaf0', headingColor: '#f8dca2', mutedText: 'rgba(246, 232, 202, 0.82)',
                borderColor: 'rgba(229, 188, 101, 0.52)', panelBorder: 'rgba(255, 210, 120, 0.40)', sparkle: 'rgba(255, 225, 145, 0.95)', motionSpeed: 16, showSparkles: true
            },
            features: ['Celestial geometry and orbital silhouettes', 'Warm gold tones with star-bright highlights', 'Monumental forms balanced by intimate scale'],
            highlighted: false, active: true
        },
        {
            id: 'crimson-archive',
            name: 'The Crimson Archive',
            tagline: 'Blood red lacquer, inherited symbols, and private history.',
            description: 'An intimate district preserving devotion through red stone, engraved metal, and heirloom memory.',
            lore: 'The Crimson Archive gathers objects like witnesses. Deep red surfaces and close-set details turn inherited motifs into new heirlooms, designed to feel older than their making and intensely personal.',
            featuredImage: 'assets/images/cherry-heart-closeup.jpg',
            accent: '#e78d96',
            theme: {
                backgroundStart: '#18090d', backgroundMid: '#4b171d', backgroundEnd: '#7e3540', accent: '#e78d96', accentStrong: '#ffc1c8', glow: '#ff9da8',
                surface: 'rgba(52, 12, 18, 0.78)', text: '#fff3f4', headingColor: '#ffd0d4', mutedText: 'rgba(248, 218, 222, 0.84)',
                borderColor: 'rgba(231, 141, 150, 0.52)', panelBorder: 'rgba(255, 171, 180, 0.40)', sparkle: 'rgba(255, 194, 198, 0.94)', motionSpeed: 14, showSparkles: true
            },
            features: ['Red enamel and jewel-tone accents', 'Archive-inspired symbols and engraving', 'Intimate heirloom scale and detail'],
            highlighted: false, active: true
        },
        {
            id: 'astral-coast',
            name: 'The Astral Coast',
            tagline: 'Salt light, tidal silver, and forms shaped by distance.',
            description: 'A weathered maritime district where moonlit metal meets fluid, horizon-wide movement.',
            lore: 'The Astral Coast exists at the edge of land and sky. Tidal curves, pale silver, and blue-black reflections create jewelry that moves like weather, carrying the calm and immense pull of open water.',
            featuredImage: 'assets/images/ember-coil hero.jpg',
            accent: '#87cbd1',
            theme: {
                backgroundStart: '#09141a', backgroundMid: '#15373d', backgroundEnd: '#4c7375', accent: '#87cbd1', accentStrong: '#c9f3f1', glow: '#73c6cf',
                surface: 'rgba(10, 31, 36, 0.78)', text: '#effbfb', headingColor: '#c6eff0', mutedText: 'rgba(211, 236, 236, 0.84)',
                borderColor: 'rgba(135, 203, 209, 0.52)', panelBorder: 'rgba(174, 225, 228, 0.40)', sparkle: 'rgba(202, 247, 248, 0.94)', motionSpeed: 22, showSparkles: true
            },
            features: ['Tidal curves and horizon-inspired lines', 'Pale silver and cool blue reflections', 'Movement that feels calm, expansive, and atmospheric'],
            highlighted: false, active: true
        }
    ];

    // Replace only the original built-in stories; never overwrite an owner's revisions.
    const LEGACY_DISTRICT_LORE = Object.fromEntries(DEFAULT_DISTRICTS.map((district) => [district.id, district.lore]));
    const DISTRICT_STORIES = {
        'opaline-district': {
            lore: 'Opaline is born where light fractures against shadow. Iridescence shifts with every movement, refusing a single definition. Sculptural lines turn uncertainty into presence. Each piece invites you to wear transformation rather than hide it. Discover jewelry made for an identity that glows on its own terms.',
            extendedLore: 'In Opaline, no reflection is final. Its shifting surfaces honor the selves we become between one chapter and the next.'
        },
        'ember-quarter': {
            lore: 'The Ember Quarter keeps the warmth that remains after the fire. Gold-toned forms rest close to the skin like a familiar promise. Here, devotion is found in the rituals repeated every day. Each piece gathers meaning as it moves through your life. Find a keepsake made to stay close and be worn often.',
            extendedLore: 'Ember treasures the quiet kind of fire: the spark carried forward, shared with another, and tended in ordinary moments.'
        },
        'lucent-vault': {
            lore: 'In the Lucent Vault, precision is an act of devotion. Clean geometry gives every line a purpose. Light settles into forms designed to hold their presence without excess. Ceremony becomes something you can carry into the everyday. Choose a piece that makes clarity feel powerful.',
            extendedLore: 'The Vault preserves balance as its oldest ritual. Every measured edge suggests that intention can be both exacting and beautiful.'
        },
        'nocturne-atelier': {
            lore: 'The Nocturne Atelier wakes when the rest of the Sanctum grows quiet. Darkened metal and sharp silhouettes hold the mystery of a private ritual. Each form feels uncovered rather than simply made. Shadow gives its details room to speak. Discover a statement for those who find beauty after dark.',
            extendedLore: 'At the midnight workbench, silence becomes part of the craft. What emerges carries the confidence of an artifact with a story yet to be told.'
        },
        'verdant-reliquary': {
            lore: 'The Verdant Reliquary keeps what the wild refuses to forget. Botanical contours and earthy patinas celebrate beauty in change. Here, symmetry gives way to growth and character. Each form carries the feeling of a secret garden made wearable. Find a piece for the part of you that is still becoming.',
            extendedLore: 'The Reliquary treats every trace of growth as a record. Its imagined garden is never finished, and neither are the stories it shelters.'
        },
        'glasswork-crown': {
            lore: 'The Glasswork Crown is built from light caught at an edge. Faceted forms turn a small movement into a new reflection. Precision lends structure to an almost weightless radiance. Every angle offers a different way to be seen. Explore pieces made to bring brilliance into focus.',
            extendedLore: 'The Crown honors the fleeting instant when reflection becomes revelation. Its geometry holds that moment just long enough to make it yours.'
        },
        'celestial-forge': {
            lore: 'The Celestial Forge follows the rhythm of distant constellations. Orbital lines and warm metal suggest motion held in place. Its forms bring the scale of the heavens close to the body. Each piece is a reminder that your own path deserves ceremony. Find a little radiance to carry into your next beginning.',
            extendedLore: 'Old maps of the night mark no single destination. In the Forge, each orbit becomes a symbol of returning to your own center.'
        },
        'crimson-archive': {
            lore: 'The Crimson Archive keeps the stories we carry closest. Deep red and engraved forms speak of devotion, memory, and return. Every detail is imagined as a witness to something worth preserving. These are heirloom-minded pieces made for personal meaning. Choose a symbol that lets your story remain visible.',
            extendedLore: 'The Archive does not ask a memory to stay unchanged. It gives the past a place beside the stories still being written.'
        },
        'astral-coast': {
            lore: 'The Astral Coast lies where the horizon meets the tide. Pale metal and fluid lines echo water under changing skies. Its forms hold both the calm of distance and the pull of motion. Each piece offers a quiet reminder to make room for what comes next. Discover jewelry shaped for a spirit that moves freely.',
            extendedLore: 'On this coast, every tide leaves a different trace. The horizon is less a boundary than an invitation to begin again.'
        }
    };
    DEFAULT_DISTRICTS.forEach((district) => Object.assign(district, DISTRICT_STORIES[district.id]));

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

    const DEFAULT_MEDIA_LIBRARY = [
        {
            id: 'media-intro-loop',
            title: 'Sanctum intro loop',
            description: 'Reusable hero media clip for seasonal callouts.',
            url: '',
            type: 'video'
        }
    ];

    const DEFAULT_SITE_SETTINGS = {
        featuredSeasonalDropEnabled: false,
        featuredSeasonalDropTitle: 'Featured Seasonal Drop',
        featuredSeasonalDropSubtitle: 'Fresh ritual pieces just entered the Sanctum.',
        featuredSeasonalDropDescription: 'Highlight a limited seasonal edit with immersive visuals and direct checkout path.',
        featuredSeasonalDropCtaLabel: 'Shop the drop',
        featuredSeasonalDropCtaHref: 'shop.html',
        featuredSeasonalDropImage: 'assets/images/cherry-heart-hero.jpg',
        featuredSeasonalDropMediaUrl: '',
        featuredSeasonalDropMediaType: 'video',
        featuredSeasonalDropProductId: '',
        homeHeroImage: 'assets/images/cherry-heart-hero.jpg',
        homeIntroText: 'Welcome to the collection.',
        homeSubtitleText: 'Jewelry forged for those who wear stories.',
        homeAnnouncementEnabled: true,
        homeAnnouncementText: 'Handmade in Glen Burnie, Maryland.',
        showHomeMarquee: true,
        showDistrictsSection: true,
        showCollectionsSection: true,
        showContactSection: true
    };

    const DEFAULT_THEME = {
        backgroundStart: '#1d0805',
        backgroundMid: '#4a180f',
        backgroundEnd: '#7a3f17',
        accent: '#d9a63a',
        accentStrong: '#f4d78a',
        glow: '#ffc966',
        controlBorder: '#e6c66e',
        focusRing: '#ffd98a',
        surface: 'rgba(40, 17, 8, 0.63)',
        text: '#f9f2e8',
        headingColor: '#f8deae',
        mutedText: 'rgba(243, 226, 195, 0.82)',
        borderColor: 'rgba(255, 130, 160, 0.42)',
        panelBorder: 'rgba(255, 172, 92, 0.36)',
        sparkle: 'rgba(255, 221, 155, 0.95)',
        glowBlurPx: 26,
        glowIntensity: 1,
        ambientSheenOpacity: 0.45,
        sparkleDensity: 1,
        sparkleOpacity: 1,
        motionSpeed: 18,
        showSparkles: true,
        brandName: 'Bleedlight Sanctum',
        headingFont: '"Cinzel Decorative", "Cinzel", Georgia, serif',
        bodyFont: '"Manrope", "Segoe UI", sans-serif',
        cardRadius: 20,
        navBackground: 'rgba(47, 19, 13, 0.94)',
        navText: '#fff2d6',
        navBorder: 'rgba(244, 215, 138, 0.38)',
        logoImage: 'assets/logo.svg'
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
    const MEDIA_LIBRARY_KEY = 'bleedlight-media-library';
    const SITE_SETTINGS_KEY = 'bleedlight-site-settings';
    const SITE_CONTENT_KEY = 'bleedlight-site-content';
    const REQUESTS_KEY = 'bleedlight-custom-requests';
    const OWNER_PASSWORD_KEY = 'bleedlight-owner-password';
    const OWNER_PASSWORD = '';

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
        const glowBlurPx = Number(nextTheme.glowBlurPx);
        const glowIntensity = Number(nextTheme.glowIntensity);
        const ambientSheenOpacity = Number(nextTheme.ambientSheenOpacity);
        const sparkleDensity = Number(nextTheme.sparkleDensity);
        const sparkleOpacity = Number(nextTheme.sparkleOpacity);
        const motionSpeed = Number(nextTheme.motionSpeed);

        return {
            backgroundStart: String(nextTheme.backgroundStart || baseTheme.backgroundStart),
            backgroundMid: String(nextTheme.backgroundMid || baseTheme.backgroundMid),
            backgroundEnd: String(nextTheme.backgroundEnd || baseTheme.backgroundEnd),
            accent: String(nextTheme.accent || baseTheme.accent),
            accentStrong: String(nextTheme.accentStrong || baseTheme.accentStrong),
            glow: String(nextTheme.glow || baseTheme.glow),
            controlBorder: String(nextTheme.controlBorder || baseTheme.controlBorder),
            focusRing: String(nextTheme.focusRing || baseTheme.focusRing),
            surface: String(nextTheme.surface || baseTheme.surface),
            text: String(nextTheme.text || baseTheme.text),
            headingColor: String(nextTheme.headingColor || baseTheme.headingColor),
            mutedText: String(nextTheme.mutedText || baseTheme.mutedText),
            borderColor: String(nextTheme.borderColor || baseTheme.borderColor),
            panelBorder: String(nextTheme.panelBorder || baseTheme.panelBorder),
            sparkle: String(nextTheme.sparkle || baseTheme.sparkle),
            glowBlurPx: Number.isFinite(glowBlurPx) ? glowBlurPx : baseTheme.glowBlurPx,
            glowIntensity: Number.isFinite(glowIntensity) ? glowIntensity : baseTheme.glowIntensity,
            ambientSheenOpacity: Number.isFinite(ambientSheenOpacity) ? ambientSheenOpacity : baseTheme.ambientSheenOpacity,
            sparkleDensity: Number.isFinite(sparkleDensity) ? sparkleDensity : baseTheme.sparkleDensity,
            sparkleOpacity: Number.isFinite(sparkleOpacity) ? sparkleOpacity : baseTheme.sparkleOpacity,
            motionSpeed: Number.isFinite(motionSpeed) ? motionSpeed : baseTheme.motionSpeed,
            showSparkles: Boolean(nextTheme.showSparkles !== false),
            brandName: String(nextTheme.brandName || baseTheme.brandName),
            headingFont: String(nextTheme.headingFont || baseTheme.headingFont),
            bodyFont: String(nextTheme.bodyFont || baseTheme.bodyFont),
            cardRadius: Number.isFinite(Number(nextTheme.cardRadius)) ? Math.max(4, Math.min(36, Number(nextTheme.cardRadius))) : baseTheme.cardRadius,
            navBackground: String(nextTheme.navBackground || baseTheme.navBackground),
            navText: String(nextTheme.navText || baseTheme.navText),
            navBorder: String(nextTheme.navBorder || baseTheme.navBorder),
            logoImage: String(nextTheme.logoImage || baseTheme.logoImage)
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
            image: imageList[0] || 'assets/images/cherry-heart-hero.jpg',
            images: imageList.length ? imageList : ['assets/images/cherry-heart-hero.jpg'],
            description: String(item && item.description ? item.description : 'A handcrafted piece for the Sanctum.'),
            price: Number(item && item.price ? item.price : 0),
            materials: normaliseMaterialList(item && item.materials),
            isProtected: false,
            isOneOfOne: Boolean(item && item.isOneOfOne),
            commissionEnabled: item && item.commissionEnabled !== false,
            archiveLabel: String(item && item.archiveLabel ? item.archiveLabel : 'Sanctum Archive'),
            districtId: String(item && item.districtId ? item.districtId : ''),
            conceptNote: '',
            category: String(item && item.category ? item.category : 'Other').trim() || 'Other',
            standalone: Boolean(item && item.standalone),
            onSale: Boolean(item && item.onSale),
            salePrice: Number(item && item.salePrice ? item.salePrice : 0)
        };
    }

    function normaliseCollection(collection, index) {
        const items = Array.isArray(collection && collection.items) ? collection.items : [];
        const fallbackDistrict = index === 0 ? 'opaline-district' : index === 1 ? 'ember-quarter' : 'lucent-vault';
        return {
            id: String(collection && collection.id ? collection.id : 'collection-' + index),
            name: String(collection && collection.name ? collection.name : 'New collection'),
            description: String(collection && collection.description ? collection.description : 'Describe your next collection.'),
            image: String(collection && collection.image ? collection.image : (items[0] && items[0].image) || 'assets/images/cherry-heart-hero.jpg'),
            images: normaliseImageList(collection && collection.images).length ? normaliseImageList(collection && collection.images) : (items.length ? [items[0].image || 'assets/images/cherry-heart-hero.jpg'] : ['assets/images/cherry-heart-hero.jpg']),
            items: items.map((item, itemIndex) => normaliseItem(item, itemIndex))
        };
    }

    const normaliseCatalog = function normaliseCatalogItems(items) {
        if (!Array.isArray(items)) {
            return getDefaultCatalog();
        }
        return items.map((item, index) => normaliseItem(item, index));
    };

    function normaliseCollections(collections) {
        if (!Array.isArray(collections) || !collections.length) {
            return getDefaultCollections();
        }
        return collections.map(normaliseCollection);
    }

    function flattenCollectionItems(collections) {
        const collectionList = Array.isArray(collections) ? collections : getDefaultCollections();
        return collectionList.reduce((allItems, collection) => {
            const list = Array.isArray(collection && collection.items) ? collection.items : [];
            return allItems.concat(list.map((item) => normaliseItem(item, allItems.length)));
        }, []);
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
            lore: String(LEGACY_DISTRICT_LORE[source.id] && source.lore === LEGACY_DISTRICT_LORE[source.id]
                ? DISTRICT_STORIES[source.id].lore
                : source.lore || source.copy || source.story || '').trim(),
            extendedLore: String(source.extendedLore !== undefined ? source.extendedLore : (DISTRICT_STORIES[source.id]?.extendedLore || '')).trim(),
            signatureProductIds: Array.isArray(source.signatureProductIds) ? source.signatureProductIds.map((id) => String(id)).filter(Boolean) : [],
            featuredImage: String(source.featuredImage || source.image || 'assets/images/cherry-heart-hero.jpg').trim() || 'assets/images/cherry-heart-hero.jpg',
            accent: String(source.accent || '#d9a63a').trim() || '#d9a63a',
            features: featureList.slice(0, 6),
            products: Array.isArray(source.products) ? source.products.map((item, productIndex) => normaliseItem(item, productIndex)) : [],
            highlighted: Boolean(source.highlighted),
            active: Boolean(source.active),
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

    function getDefaultSiteContent() {
        return JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT));
    }

    function getSiteContent() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultSiteContent();
        }

        const saved = global.localStorage.getItem(SITE_CONTENT_KEY);
        if (!saved) {
            const defaultContent = getDefaultSiteContent();
            global.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(defaultContent));
            return defaultContent;
        }

        try {
            return normaliseSiteContent(JSON.parse(saved));
        } catch (error) {
            const defaultContent = getDefaultSiteContent();
            global.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(defaultContent));
            return defaultContent;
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

    function normaliseMediaAsset(entry, index = 0) {
        const source = entry && typeof entry === 'object' ? entry : {};
        return {
            id: String(source.id || source.title || `media-${index + 1}`),
            title: String(source.title || 'Untitled media'),
            description: String(source.description || ''),
            url: String(source.url || '').trim(),
            type: String(source.type || 'video').toLowerCase() === 'audio' ? 'audio' : (String(source.type || 'video').toLowerCase() === 'youtube' ? 'youtube' : 'video')
        };
    }

    function normaliseMediaLibrary(entries) {
        const list = Array.isArray(entries) ? entries : DEFAULT_MEDIA_LIBRARY;
        return list.map((entry, index) => normaliseMediaAsset(entry, index));
    }

    function getDefaultMediaLibrary() {
        return DEFAULT_MEDIA_LIBRARY.map((entry, index) => normaliseMediaAsset(entry, index));
    }

    function normaliseSiteSettings(settings) {
        const source = settings && typeof settings === 'object' ? settings : {};
        const defaults = DEFAULT_SITE_SETTINGS;
        const mediaType = String(source.featuredSeasonalDropMediaType || defaults.featuredSeasonalDropMediaType || 'video').toLowerCase();

        return {
            featuredSeasonalDropEnabled: source.featuredSeasonalDropEnabled !== undefined ? Boolean(source.featuredSeasonalDropEnabled) : Boolean(defaults.featuredSeasonalDropEnabled),
            featuredSeasonalDropTitle: String(source.featuredSeasonalDropTitle || defaults.featuredSeasonalDropTitle),
            featuredSeasonalDropSubtitle: String(source.featuredSeasonalDropSubtitle || defaults.featuredSeasonalDropSubtitle),
            featuredSeasonalDropDescription: String(source.featuredSeasonalDropDescription || defaults.featuredSeasonalDropDescription),
            featuredSeasonalDropCtaLabel: String(source.featuredSeasonalDropCtaLabel || defaults.featuredSeasonalDropCtaLabel),
            featuredSeasonalDropCtaHref: String(source.featuredSeasonalDropCtaHref || defaults.featuredSeasonalDropCtaHref),
            featuredSeasonalDropImage: String(source.featuredSeasonalDropImage || defaults.featuredSeasonalDropImage),
            featuredSeasonalDropMediaUrl: String(source.featuredSeasonalDropMediaUrl || defaults.featuredSeasonalDropMediaUrl),
            featuredSeasonalDropMediaType: mediaType === 'audio' ? 'audio' : (mediaType === 'youtube' ? 'youtube' : 'video'),
            featuredSeasonalDropProductId: String(source.featuredSeasonalDropProductId || defaults.featuredSeasonalDropProductId),
            homeHeroImage: String(source.homeHeroImage || defaults.homeHeroImage),
            pageEdits: Object.fromEntries(Object.entries(source.pageEdits && typeof source.pageEdits === 'object' ? source.pageEdits : {}).map(([page, entries]) => [
                String(page).slice(0, 80),
                Object.fromEntries(Object.entries(entries && typeof entries === 'object' ? entries : {}).map(([selector, edit]) => [
                    String(selector).slice(0, 500),
                    {
                        text: edit && edit.text !== undefined ? String(edit.text).slice(0, 2000) : undefined,
                        href: edit && edit.href !== undefined ? String(edit.href).slice(0, 1000) : undefined,
                        src: edit && edit.src !== undefined ? String(edit.src).slice(0, 12 * 1024 * 1024) : undefined,
                        alt: edit && edit.alt !== undefined ? String(edit.alt).slice(0, 500) : undefined,
                        placeholder: edit && edit.placeholder !== undefined ? String(edit.placeholder).slice(0, 500) : undefined
                    }
                ]))
            ])),
            homeIntroText: String(source.homeIntroText || defaults.homeIntroText),
            homeSubtitleText: String(source.homeSubtitleText || defaults.homeSubtitleText),
            homeAnnouncementEnabled: source.homeAnnouncementEnabled !== undefined ? Boolean(source.homeAnnouncementEnabled) : Boolean(defaults.homeAnnouncementEnabled),
            homeAnnouncementText: String(source.homeAnnouncementText || defaults.homeAnnouncementText),
            showHomeMarquee: source.showHomeMarquee !== undefined ? Boolean(source.showHomeMarquee) : Boolean(defaults.showHomeMarquee),
            showDistrictsSection: source.showDistrictsSection !== undefined ? Boolean(source.showDistrictsSection) : Boolean(defaults.showDistrictsSection),
            showCollectionsSection: source.showCollectionsSection !== undefined ? Boolean(source.showCollectionsSection) : Boolean(defaults.showCollectionsSection),
            showContactSection: source.showContactSection !== undefined ? Boolean(source.showContactSection) : Boolean(defaults.showContactSection)
        };
    }

    function getDefaultSiteSettings() {
        return normaliseSiteSettings(DEFAULT_SITE_SETTINGS);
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

        const key = DISTRICT_KEY;
        const migrationKey = 'bleedlight-district-visibility-20261221';
        const saved = global.localStorage.getItem(key);
        if (!saved) {
            global.localStorage.setItem(key, JSON.stringify(getDefaultDistricts()));
            global.localStorage.setItem(migrationKey, 'done');
            return getDefaultDistricts();
        }

        try {
            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed) || !parsed.length) {
                global.localStorage.setItem(migrationKey, 'done');
                return getDefaultDistricts();
            }
            if (!global.localStorage.getItem(migrationKey)) {
                // Update only the original built-in visibility pattern, preserving customized settings.
                const originalDefaults = DEFAULT_DISTRICTS.every((district) => {
                    const savedDistrict = parsed.find((entry) => entry && entry.id === district.id);
                    const wasOpaline = district.id === 'opaline-district';
                    return savedDistrict && savedDistrict.active === wasOpaline && savedDistrict.highlighted === wasOpaline;
                });
                if (originalDefaults) {
                    parsed.forEach((district) => {
                        if (district && DEFAULT_DISTRICTS.some((entry) => entry.id === district.id)) {
                            district.active = true;
                            if (district.id === 'opaline-district') district.highlighted = false;
                        }
                    });
                    global.localStorage.setItem(key, JSON.stringify(parsed));
                }
                global.localStorage.setItem(migrationKey, 'done');
            }
            return parsed.map((district, index) => normaliseDistrict(district, index));
        } catch (error) {
            global.localStorage.setItem(key, JSON.stringify(getDefaultDistricts()));
            global.localStorage.setItem(migrationKey, 'done');
            return getDefaultDistricts();
        }
    }

    async function saveDistricts(districts) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultDistricts(), persisted: false, live: false };
        }

        const key = 'bleedlight-sanctum-districts';
        const normalised = Array.isArray(districts) && districts.length
            ? districts.map((district, index) => normaliseDistrict(district, index))
            : getDefaultDistricts();
        global.localStorage.setItem(key, JSON.stringify(normalised));
        global.localStorage.setItem('bleedlight-district-visibility-20261221', 'done');
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/districts', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
    }

    async function saveCollections(collections) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultCollections(), persisted: false, live: false };
        }

        const normalised = normaliseCollections(collections);
        global.localStorage.setItem(COLLECTION_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/collections', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
    }

    function getDefaultCatalog() {
        return DEFAULT_ITEMS.map(normaliseItem);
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

    async function saveCatalog(items) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultCatalog(), persisted: false, live: false };
        }

        const normalised = normaliseCatalog(items);
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/catalog', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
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

    async function saveTheme(theme) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultTheme(), persisted: false, live: false };
        }

        const normalised = normaliseTheme(theme);
        global.localStorage.setItem(THEME_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/theme', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: payload && typeof payload === 'object' ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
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

    async function saveMaterialsLibrary(entries) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultMaterialsLibrary(), persisted: false, live: false };
        }

        const normalised = normaliseMaterialLibrary(entries);
        global.localStorage.setItem('bleedlight-materials-library', JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/materials-library', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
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

    async function saveTutorialVideos(entries) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultTutorials(), persisted: false, live: false };
        }

        const normalised = normaliseVideoLibrary(entries, getDefaultTutorials());
        global.localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/tutorials', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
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

    async function saveBusinessVideos(entries) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultBusinessVideos(), persisted: false, live: false };
        }

        const normalised = normaliseVideoLibrary(entries, getDefaultBusinessVideos());
        global.localStorage.setItem('bleedlight-business-videos', JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/business-videos', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
    }

    function getMediaLibrary() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultMediaLibrary();
        }

        const saved = global.localStorage.getItem(MEDIA_LIBRARY_KEY);
        if (!saved) {
            global.localStorage.setItem(MEDIA_LIBRARY_KEY, JSON.stringify(getDefaultMediaLibrary()));
            return getDefaultMediaLibrary();
        }

        try {
            return normaliseMediaLibrary(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem(MEDIA_LIBRARY_KEY, JSON.stringify(getDefaultMediaLibrary()));
            return getDefaultMediaLibrary();
        }
    }

    async function saveMediaLibrary(entries) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultMediaLibrary(), persisted: false, live: false };
        }

        const normalised = normaliseMediaLibrary(entries);
        global.localStorage.setItem(MEDIA_LIBRARY_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/media-library', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: Array.isArray(payload) ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
    }

    function getSiteSettings() {
        if (typeof global.localStorage === 'undefined') {
            return getDefaultSiteSettings();
        }

        const saved = global.localStorage.getItem(SITE_SETTINGS_KEY);
        if (!saved) {
            global.localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(getDefaultSiteSettings()));
            return getDefaultSiteSettings();
        }

        try {
            return normaliseSiteSettings(JSON.parse(saved));
        } catch (error) {
            global.localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(getDefaultSiteSettings()));
            return getDefaultSiteSettings();
        }
    }

    async function saveSiteSettings(settings) {
        if (typeof global.localStorage === 'undefined') {
            return { data: getDefaultSiteSettings(), persisted: false, live: false };
        }

        const normalised = normaliseSiteSettings(settings);
        global.localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(normalised));
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/site-settings', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(normalised)
                });
                if (response.ok) {
                    const payload = await response.json();
                    return { data: payload && typeof payload === 'object' ? payload : normalised, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: normalised, persisted: true, live: false };
    }

    function getOwnerPassword() {
        if (typeof global.localStorage === 'undefined') {
            return OWNER_PASSWORD;
        }

        const stored = global.localStorage.getItem(OWNER_PASSWORD_KEY);
        return stored ? String(stored) : OWNER_PASSWORD;
    }

    async function setOwnerPassword(nextPassword) {
        if (typeof global.localStorage === 'undefined') {
            return { data: OWNER_PASSWORD, persisted: false, live: false };
        }

        const value = String(nextPassword || '').trim();
        if (!value) {
            return { data: getOwnerPassword(), persisted: false, live: false };
        }

        global.localStorage.setItem(OWNER_PASSWORD_KEY, value);
        if (typeof global.fetch === 'function' && typeof window !== 'undefined') {
            try {
                const response = await global.fetch('/api/owner-password', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ownerPassword: value })
                });
                if (response.ok) {
                    return { data: value, persisted: true, live: true };
                }
            } catch (error) {}
        }
        return { data: value, persisted: true, live: false };
    }

    const api = {
        STORAGE_KEY,
        COLLECTION_KEY,
        THEME_KEY,
        MEDIA_LIBRARY_KEY,
        SITE_SETTINGS_KEY,
        SITE_CONTENT_KEY,
        REQUESTS_KEY,
        OWNER_PASSWORD_KEY,
        OWNER_PASSWORD,
        DEFAULT_ITEMS,
        DEFAULT_COLLECTIONS,
        DEFAULT_DISTRICTS,
        DEFAULT_MATERIALS_LIBRARY,
        DEFAULT_TUTORIALS,
        DEFAULT_BUSINESS_VIDEOS,
        DEFAULT_MEDIA_LIBRARY,
        DEFAULT_SITE_SETTINGS,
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
        normaliseMediaAsset,
        normaliseMediaLibrary,
        normaliseSiteSettings,
        normaliseSiteContent,
        flattenCollectionItems,
        getDefaultCatalog,
        getDefaultCollections,
        getDefaultDistricts,
        getDefaultMaterialsLibrary,
        getDefaultTutorials,
        getDefaultBusinessVideos,
        getDefaultMediaLibrary,
        getDefaultSiteSettings,
        getDefaultSiteContent,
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
        getMediaLibrary,
        saveMediaLibrary,
        getSiteSettings,
        saveSiteSettings,
        getSiteContent,
        saveSiteContent,
        getRequests,
        saveRequests,
        addRequest,
        getUploads,
        addUpload,
        getOwnerPassword,
        setOwnerPassword
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }

    global.BleedlightData = api;
})(typeof window !== 'undefined' ? window : globalThis);
