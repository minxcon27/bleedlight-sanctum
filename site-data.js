(function (global) {
    const DEFAULT_ITEMS = [
        {
            id: 'cherry-heart',
            name: 'Cherry Heart',
            image: 'assets/images/cherry-heart-hero.jpg',
            description: 'A vivid expression of passion, desire, and devotion.',
            price: 180,
            materials: [
                { name: 'Gold vermeil', available: true, stock: 8 },
                { name: 'Sterling silver', available: true, stock: 4 },
                { name: 'On hold', available: false, stock: 0 }
            ],
            isProtected: true
        },
        {
            id: 'sacred-geoprism',
            name: 'Sacred Geoprism',
            image: 'assets/images/sacred-geoprism hero.jpg',
            description: 'Geometry transformed into wearable ritual.',
            price: 210,
            materials: [
                { name: 'Gold vermeil', available: true, stock: 5 },
                { name: 'Antique bronze', available: true, stock: 3 },
                { name: 'Blackened steel', available: false, stock: 0 }
            ],
            isProtected: true
        },
        {
            id: 'ember-coil',
            name: 'Ember Coil',
            image: 'assets/images/ember-coil hero.jpg',
            description: 'A little fire wrapped around the body.',
            price: 195,
            materials: [
                { name: 'Rose gold', available: true, stock: 6 },
                { name: 'Gunmetal', available: true, stock: 2 },
                { name: 'Custom finish', available: false, stock: 0 }
            ],
            isProtected: false
        }
    ];

    const DEFAULT_COLLECTIONS = [
        {
            id: 'sanctum-foundations',
            name: 'Sanctum Foundations',
            description: 'Core ritual pieces designed for everyday devotion.',
            items: DEFAULT_ITEMS.map((item) => ({ ...item }))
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
                surface: 'rgba(20, 14, 27, 0.72)',
                text: '#f9f2ff',
                headingColor: '#f2d8ff',
                mutedText: 'rgba(227, 214, 245, 0.8)',
                borderColor: 'rgba(174, 130, 255, 0.52)',
                panelBorder: 'rgba(184, 156, 255, 0.4)',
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
                surface: 'rgba(46, 24, 15, 0.72)',
                text: '#fff5eb',
                headingColor: '#ffd4a6',
                mutedText: 'rgba(255, 231, 194, 0.8)',
                borderColor: 'rgba(255, 146, 89, 0.5)',
                panelBorder: 'rgba(255, 190, 118, 0.42)',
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
                surface: 'rgba(22, 18, 17, 0.72)',
                text: '#fdf4d8',
                headingColor: '#f9e5a6',
                mutedText: 'rgba(246, 230, 177, 0.8)',
                borderColor: 'rgba(212, 165, 76, 0.48)',
                panelBorder: 'rgba(242, 194, 93, 0.4)',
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
        surface: 'rgba(40, 17, 8, 0.63)',
        text: '#f9f2e8',
        headingColor: '#f8deae',
        mutedText: 'rgba(243, 226, 195, 0.82)',
        borderColor: 'rgba(255, 130, 160, 0.42)',
        panelBorder: 'rgba(255, 172, 92, 0.36)',
        sparkle: 'rgba(255, 221, 155, 0.95)',
        motionSpeed: 18,
        showSparkles: true,
        brandName: 'Bleedlight Sanctum'
    };

    const STORAGE_KEY = 'bleedlight-sanctum-items';
    const COLLECTION_KEY = 'bleedlight-sanctum-collections';
    const THEME_KEY = 'bleedlight-sanctum-theme';
    const OWNER_PASSWORD_KEY = 'bleedlight-owner-password';
    const OWNER_PASSWORD = 'BleedlightSanctum1027';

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

        return {
            backgroundStart: String(nextTheme.backgroundStart || baseTheme.backgroundStart),
            backgroundMid: String(nextTheme.backgroundMid || baseTheme.backgroundMid),
            backgroundEnd: String(nextTheme.backgroundEnd || baseTheme.backgroundEnd),
            accent: String(nextTheme.accent || baseTheme.accent),
            accentStrong: String(nextTheme.accentStrong || baseTheme.accentStrong),
            glow: String(nextTheme.glow || baseTheme.glow),
            surface: String(nextTheme.surface || baseTheme.surface),
            text: String(nextTheme.text || baseTheme.text),
            headingColor: String(nextTheme.headingColor || baseTheme.headingColor),
            mutedText: String(nextTheme.mutedText || baseTheme.mutedText),
            borderColor: String(nextTheme.borderColor || baseTheme.borderColor),
            panelBorder: String(nextTheme.panelBorder || baseTheme.panelBorder),
            sparkle: String(nextTheme.sparkle || baseTheme.sparkle),
            motionSpeed: Number(nextTheme.motionSpeed) || baseTheme.motionSpeed,
            showSparkles: Boolean(nextTheme.showSparkles !== false),
            brandName: String(nextTheme.brandName || baseTheme.brandName)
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

        return {
            id: String(item && item.id ? item.id : 'item-' + index),
            name: String(item && item.name ? item.name : 'Untitled piece'),
            image: imageList[0] || 'assets/images/placeholder.jpg',
            images: imageList.length ? imageList : ['assets/images/placeholder.jpg'],
            description: String(item && item.description ? item.description : 'A handcrafted piece for the Sanctum.'),
            price: Number(item && item.price ? item.price : 0),
            materials: normaliseMaterialList(item && item.materials),
            isProtected: Boolean(item && item.isProtected),
            conceptNote: String(item && item.conceptNote ? item.conceptNote : 'Protected concept')
        };
    }

    function normaliseCollection(collection, index) {
        const items = Array.isArray(collection && collection.items) ? collection.items : [];
        return {
            id: String(collection && collection.id ? collection.id : 'collection-' + index),
            name: String(collection && collection.name ? collection.name : 'New collection'),
            description: String(collection && collection.description ? collection.description : 'Describe your next collection.'),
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

        return {
            id: String(source.id || `district-${index + 1}`),
            name: String(source.name || `District ${index + 1}`).trim() || `District ${index + 1}`,
            tagline: String(source.tagline || 'A living sanctuary of craft').trim() || 'A living sanctuary of craft',
            description: String(source.description || 'A curated district experience for the Sanctum.').trim() || 'A curated district experience for the Sanctum.',
            lore: String(source.lore || source.copy || source.story || '').trim(),
            featuredImage: String(source.featuredImage || source.image || 'assets/images/placeholder.jpg').trim() || 'assets/images/placeholder.jpg',
            accent: String(source.accent || '#d9a63a').trim() || '#d9a63a',
            features: featureList.slice(0, 6),
            highlighted: Boolean(source.highlighted),
            active: Boolean(source.active) || (index === 0 && !Array.isArray(source.id)),
            theme: {
                backgroundStart: String(nextTheme.backgroundStart || '#1d0805'),
                backgroundMid: String(nextTheme.backgroundMid || '#4a180f'),
                backgroundEnd: String(nextTheme.backgroundEnd || '#7a3f17'),
                accent: String(nextTheme.accent || source.accent || '#d9a63a'),
                accentStrong: String(nextTheme.accentStrong || '#f4d78a'),
                glow: String(nextTheme.glow || '#ffc966'),
                surface: String(nextTheme.surface || 'rgba(40, 17, 8, 0.63)'),
                text: String(nextTheme.text || '#f9f2e8'),
                headingColor: String(nextTheme.headingColor || '#f8deae'),
                mutedText: String(nextTheme.mutedText || 'rgba(243, 226, 195, 0.82)'),
                borderColor: String(nextTheme.borderColor || 'rgba(255, 130, 160, 0.42)'),
                panelBorder: String(nextTheme.panelBorder || 'rgba(255, 172, 92, 0.36)'),
                sparkle: String(nextTheme.sparkle || 'rgba(255, 221, 155, 0.95)'),
                sparkleColor: String(nextTheme.sparkleColor || nextTheme.sparkle || '#f5dca0'),
                sparkleOpacity: Number(nextTheme.sparkleOpacity) > 0 ? Number(nextTheme.sparkleOpacity) : 0.8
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

    function getDefaultCatalog() {
        return DEFAULT_ITEMS.map(normaliseItem);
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
