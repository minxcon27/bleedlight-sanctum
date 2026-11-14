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

    const DEFAULT_THEME = {
        backgroundStart: '#1d0805',
        backgroundMid: '#4a180f',
        backgroundEnd: '#7a3f17',
        accent: '#d9a63a',
        accentStrong: '#f4d78a',
        glow: '#ffc966',
        surface: 'rgba(40, 17, 8, 0.63)',
        text: '#f9f2e8',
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
            sparkle: String(nextTheme.sparkle || baseTheme.sparkle),
            motionSpeed: Number(nextTheme.motionSpeed) || baseTheme.motionSpeed,
            showSparkles: Boolean(nextTheme.showSparkles !== false),
            brandName: String(nextTheme.brandName || baseTheme.brandName)
        };
    }

    function normaliseItem(item, index) {
        return {
            id: String(item && item.id ? item.id : 'item-' + index),
            name: String(item && item.name ? item.name : 'Untitled piece'),
            image: String(item && item.image ? item.image : 'assets/images/placeholder.jpg'),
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
            items: items.map((item, itemIndex) => normaliseItem(item, itemIndex))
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

    function getDefaultTheme() {
        return { ...DEFAULT_THEME };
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
        DEFAULT_THEME,
        normaliseCatalog,
        normaliseCollections,
        normaliseCollection,
        normaliseItem,
        normaliseTheme,
        normaliseMaterial,
        normaliseMaterialList,
        flattenCollectionItems,
        getDefaultCatalog,
        getDefaultCollections,
        getDefaultTheme,
        getCollections,
        saveCollections,
        getCatalog,
        saveCatalog,
        getTheme,
        saveTheme,
        getOwnerPassword,
        setOwnerPassword
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }

    global.BleedlightData = api;
})(typeof window !== 'undefined' ? window : globalThis);
