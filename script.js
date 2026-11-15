(function () {
    const body = document.body;
    const enterButton = document.getElementById("enter-button");
    const title = document.getElementById("title");
    const subtitle = document.getElementById("subtitle");
    const landing = document.getElementById("landing");
    const sanctum = document.getElementById("sanctum");
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelectorAll(".nav-links a");
    const navMenu = document.getElementById("sanctum-nav");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const checkoutForm = document.getElementById("checkout-form");
    const checkoutStatus = document.getElementById("checkout-status");
    const ownerStorageKey = "bleedlight-owner-access";
    const cartStorageKey = "bleedlight-cart";
    const orderStorageKey = "bleedlight-orders";
    const businessEmail = "bleedlightsanctum@gmail.com";
    const defaultOwnerPassword = window.BleedlightData ? window.BleedlightData.OWNER_PASSWORD : "BleedlightSanctum1027";

    function getTheme() {
        if (window.BleedlightData && window.BleedlightData.getTheme) {
            return window.BleedlightData.getTheme();
        }

        return {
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
    }

    function saveTheme(theme) {
        if (window.BleedlightData && window.BleedlightData.saveTheme) {
            return window.BleedlightData.saveTheme(theme);
        }

        return theme;
    }

    function getMaterialsLibrary() {
        if (window.BleedlightData && window.BleedlightData.getMaterialsLibrary) {
            return window.BleedlightData.getMaterialsLibrary();
        }

        try {
            return JSON.parse(localStorage.getItem('bleedlight-materials-library') || '[]');
        } catch (error) {
            return [];
        }
    }

    function saveMaterialsLibrary(entries) {
        if (window.BleedlightData && window.BleedlightData.saveMaterialsLibrary) {
            return window.BleedlightData.saveMaterialsLibrary(entries);
        }

        localStorage.setItem('bleedlight-materials-library', JSON.stringify(entries));
        return entries;
    }

    function getTutorialVideos() {
        if (window.BleedlightData && window.BleedlightData.getTutorialVideos) {
            return window.BleedlightData.getTutorialVideos();
        }

        try {
            return JSON.parse(localStorage.getItem('bleedlight-tutorial-videos') || '[]');
        } catch (error) {
            return [];
        }
    }

    function saveTutorialVideos(entries) {
        if (window.BleedlightData && window.BleedlightData.saveTutorialVideos) {
            return window.BleedlightData.saveTutorialVideos(entries);
        }

        localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(entries));
        return entries;
    }

    function getBusinessVideos() {
        if (window.BleedlightData && window.BleedlightData.getBusinessVideos) {
            return window.BleedlightData.getBusinessVideos();
        }

        try {
            return JSON.parse(localStorage.getItem('bleedlight-business-videos') || '[]');
        } catch (error) {
            return [];
        }
    }

    function saveBusinessVideos(entries) {
        if (window.BleedlightData && window.BleedlightData.saveBusinessVideos) {
            return window.BleedlightData.saveBusinessVideos(entries);
        }

        localStorage.setItem('bleedlight-business-videos', JSON.stringify(entries));
        return entries;
    }

    function getOwnerPassword() {
        if (window.BleedlightData && window.BleedlightData.getOwnerPassword) {
            return window.BleedlightData.getOwnerPassword();
        }

        return defaultOwnerPassword;
    }

    function setOwnerPassword(nextPassword) {
        if (window.BleedlightData && window.BleedlightData.setOwnerPassword) {
            return window.BleedlightData.setOwnerPassword(nextPassword);
        }

        return nextPassword;
    }

    function applyTheme(theme) {
        const rootTheme = theme || getTheme();
        const root = document.documentElement;

        root.style.setProperty('--bg-start', rootTheme.backgroundStart || '#1d0805');
        root.style.setProperty('--bg-mid', rootTheme.backgroundMid || '#4a180f');
        root.style.setProperty('--bg-end', rootTheme.backgroundEnd || '#7a3f17');
        root.style.setProperty('--accent', rootTheme.accent || '#d9a63a');
        root.style.setProperty('--accent-strong', rootTheme.accentStrong || '#f4d78a');
        root.style.setProperty('--glow', rootTheme.glow || '#ffc966');
        root.style.setProperty('--surface', rootTheme.surface || 'rgba(40, 17, 8, 0.63)');
        root.style.setProperty('--text', rootTheme.text || '#f9f2e8');
        root.style.setProperty('--heading-color', rootTheme.headingColor || '#f8deae');
        root.style.setProperty('--muted-text', rootTheme.mutedText || 'rgba(243, 226, 195, 0.82)');
        root.style.setProperty('--border-color', rootTheme.borderColor || 'rgba(255, 130, 160, 0.42)');
        root.style.setProperty('--panel-border-color', rootTheme.panelBorder || 'rgba(255, 172, 92, 0.36)');
        root.style.setProperty('--sparkle', rootTheme.sparkle || 'rgba(255, 221, 155, 0.95)');
        root.style.setProperty('--motion-speed', String(Number(rootTheme.motionSpeed) || 18) + 's');

        const brandName = rootTheme.brandName || 'Bleedlight Sanctum';
        document.querySelectorAll('.nav-logo').forEach((element) => {
            element.innerHTML = `
                <img src="assets/logo.svg" alt="${escapeHtml(brandName)} logo">
                <span>${escapeHtml(brandName)}</span>
            `;
        });

        const titleElement = document.getElementById('title');
        if (titleElement) {
            titleElement.textContent = brandName;
        }

        body.style.setProperty('--sparkle-opacity', rootTheme.showSparkles === false ? '0' : '1');
    }

    function escapeHtml(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function attachMediaUploadHandlers() {
        document.querySelectorAll('input[data-upload-target]').forEach((input) => {
            input.onchange = function () {
                const file = this.files && this.files[0];
                if (!file) {
                    return;
                }

                const reader = new FileReader();
                reader.onload = function () {
                    const targetName = this.dataset.uploadTarget;
                    const scope = this.closest('.owner-item') || this.closest('.owner-collection') || this.closest('.owner-card') || document.body;
                    const target = scope.querySelector(`[data-district-field="${targetName}"]`) || scope.querySelector(`[data-item-field="${targetName}"]`) || scope.querySelector(`[data-material-field="${targetName}"]`) || scope.querySelector(`[data-collection-field="${targetName}"]`);
                    if (target) {
                        target.value = reader.result;
                    }
                }.bind(this);
                reader.readAsDataURL(file);
            };
        });
    }

    function formatPrice(value) {
        const amount = Number(value) || 0;
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(amount);
    }

    function getOrders() {
        try {
            const rawOrders = localStorage.getItem(orderStorageKey);
            if (!rawOrders) {
                return [];
            }
            const parsed = JSON.parse(rawOrders);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function saveOrders(orders) {
        const nextOrders = Array.isArray(orders) ? orders : [];
        localStorage.setItem(orderStorageKey, JSON.stringify(nextOrders));

        if (typeof fetch === 'function') {
            fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orders: nextOrders })
            }).catch(() => {});
        }
    }

    function getCollections() {
        if (window.BleedlightData && window.BleedlightData.getCollections) {
            return window.BleedlightData.getCollections();
        }

        return [];
    }

    function getDistricts() {
        if (window.BleedlightData && window.BleedlightData.getDistricts) {
            return window.BleedlightData.getDistricts();
        }

        return window.BleedlightData && window.BleedlightData.getDefaultDistricts
            ? window.BleedlightData.getDefaultDistricts()
            : [];
    }

    function saveCollections(collections) {
        if (window.BleedlightData && window.BleedlightData.saveCollections) {
            return window.BleedlightData.saveCollections(collections);
        }

        return collections;
    }

    function saveDistricts(districts) {
        if (window.BleedlightData && window.BleedlightData.saveDistricts) {
            return window.BleedlightData.saveDistricts(districts);
        }

        return districts;
    }

    function getCatalog() {
        if (window.BleedlightData) {
            return window.BleedlightData.getCatalog();
        }

        return [];
    }

    function saveCatalog(items) {
        if (window.BleedlightData) {
            return window.BleedlightData.saveCatalog(items);
        }

        return items;
    }

    function getMaterialOptions(item) {
        if (!item || !Array.isArray(item.materials) || !item.materials.length) {
            return [{ name: 'Classic', available: true, stock: 999 }];
        }

        return item.materials.map((material) => ({
            name: String(material && material.name ? material.name : 'Classic'),
            available: material && material.available !== false && Number(material.stock || 999) > 0,
            stock: Number(material && material.stock ? material.stock : 999)
        }));
    }

    function getCollectionById(collectionId) {
        const collections = getCollections();
        return collections.find((collection) => collection.id === collectionId) || null;
    }

    function getProductById(productId) {
        const catalog = getCatalog();
        return catalog.find((item) => String(item && item.id) === String(productId)) || null;
    }

    function openProductPage(productId) {
        if (!productId) {
            return;
        }

        window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
    }

    function isOwnerLoggedIn() {
        return sessionStorage.getItem(ownerStorageKey) === "true" ||
            new URLSearchParams(window.location.search).get("owner") === getOwnerPassword();
    }

    function setOwnerLoggedIn(isLoggedIn) {
        if (isLoggedIn) {
            sessionStorage.setItem(ownerStorageKey, "true");
            return;
        }

        sessionStorage.removeItem(ownerStorageKey);
    }

    function getCart() {
        try {
            const savedCart = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
            return Array.isArray(savedCart) ? savedCart : [];
        } catch (error) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    }

    function addToCart(itemId, selectedMaterial) {
        const catalog = getCatalog();
        const item = catalog.find((entry) => entry.id === itemId);

        if (!item) {
            return;
        }

        const materialOptions = getMaterialOptions(item);
        const materialName = (selectedMaterial && materialOptions.some((option) => option.name === selectedMaterial && option.available))
            ? selectedMaterial
            : materialOptions.find((option) => option.available)?.name || 'Classic';

        const cart = getCart();
        const existingItem = cart.find((entry) => entry.id === itemId && entry.material === materialName);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: Number(item.price) || 0,
                quantity: 1,
                material: materialName
            });
        }

        saveCart(cart);
        updateCartUI();
    }

    function removeCartItem(itemId) {
        const cart = getCart().filter((entry) => !(entry.id === itemId));
        saveCart(cart);
        updateCartUI();
        if (checkoutStatus) {
            checkoutStatus.textContent = "Cart updated.";
        }
    }

    function getPrimaryImage(itemOrCollection) {
        if (!itemOrCollection) {
            return 'assets/images/placeholder.jpg';
        }

        if (Array.isArray(itemOrCollection.images) && itemOrCollection.images.length) {
            return itemOrCollection.images[0];
        }

        if (Array.isArray(itemOrCollection.items) && itemOrCollection.items.length && itemOrCollection.items[0]) {
            return getPrimaryImage(itemOrCollection.items[0]);
        }

        return itemOrCollection.image || 'assets/images/placeholder.jpg';
    }

    function renderCollectionsPage() {
        const grid = document.querySelector("#collection-grid[data-catalog='collections']");
        const detail = document.getElementById("collection-detail");

        if (!grid) {
            return;
        }

        const collections = getCollections();
        grid.innerHTML = collections.map((collection) => {
            const firstImage = getPrimaryImage(collection);
            const itemCount = Array.isArray(collection.items) ? collection.items.length : 0;
            const summary = collection.description || 'A curated collection of sacred pieces.';
            return `
                <article class="collection-card" data-collection-id="${escapeHtml(collection.id)}">
                    <div class="collection-image">
                        <img src="${escapeHtml(firstImage)}" alt="${escapeHtml(collection.name)} collection highlight">
                    </div>
                    <div class="collection-card-body">
                        <h4>${escapeHtml(collection.name)}</h4>
                        <p>${escapeHtml(summary)}</p>
                        <div class="collection-meta">
                            <span>${itemCount} pieces</span>
                            <button type="button" class="collection-open-button" data-collection-id="${escapeHtml(collection.id)}">View collection</button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll(".collection-card, .collection-open-button").forEach((element) => {
            element.addEventListener("click", function (event) {
                const collectionId = element.dataset.collectionId || event.currentTarget.dataset.collectionId;
                if (!collectionId) {
                    return;
                }
                openCollectionDetail(collectionId);
            });
        });

        if (collections.length && detail) {
            openCollectionDetail(collections[0].id);
        }
    }

    function openCollectionDetail(collectionId) {
        const detail = document.getElementById("collection-detail");
        if (!detail) {
            return;
        }

        const collections = getCollections();
        const collection = collections.find((entry) => entry.id === collectionId) || collections[0];
        if (!collection) {
            detail.innerHTML = "<p>No collection available.</p>";
            return;
        }

        const itemsMarkup = (collection.items || []).map((item) => {
            const materials = Array.isArray(item.materials) ? item.materials.filter((entry) => entry && entry.available !== false) : [];
            const materialOptions = materials.length ? materials.map((material) => `${escapeHtml(material.name)}`).join(', ') : 'Classic';
            const protectedLabel = item.isProtected ? '<span class="concept-protection">Protected</span>' : '';
            const itemImage = getPrimaryImage(item);
            return `
                <article class="collection-detail-item">
                    <div class="shop-image">
                        <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
                        ${protectedLabel}
                    </div>
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="material-picker">
                        Material options: ${escapeHtml(materialOptions)}
                    </div>
                    <div class="shop-meta">
                        <strong>${formatPrice(item.price)}</strong>
                        <div class="shop-card-actions">
                            <button type="button" class="secondary-button product-link-button" data-product-id="${escapeHtml(item.id)}">View</button>
                            <button type="button" class="buy-button" data-item-id="${escapeHtml(item.id)}">Add to cart</button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        detail.dataset.collectionId = collection.id;
        detail.innerHTML = `
            <div class="collection-detail-header">
                <div>
                    <h3>${escapeHtml(collection.name)}</h3>
                    <p>${escapeHtml(collection.description)}</p>
                </div>
                <button type="button" class="secondary-button" data-action="shop-this-collection">Shop this section</button>
            </div>
            <div class="collection-detail-grid">
                ${itemsMarkup || '<p>No pieces in this collection yet.</p>'}
            </div>
        `;

        detail.querySelector('[data-action="shop-this-collection"]')?.addEventListener('click', function () {
            document.getElementById('shop-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.location.href = 'shop.html';
        });

        detail.querySelectorAll('.buy-button').forEach((button) => {
            button.addEventListener('click', function () {
                addToCart(button.dataset.itemId);
            });
        });

        detail.querySelectorAll('.product-link-button').forEach((button) => {
            button.addEventListener('click', function () {
                openProductPage(button.dataset.productId);
            });
        });
    }

    function renderDistrictShowcase() {
        const districtContainer = document.getElementById('district-showcase');
        if (!districtContainer) {
            return;
        }

        const districts = getDistricts();
        districtContainer.innerHTML = districts.map((district) => {
            const accent = district.accent || '#d9a63a';
            const theme = district.theme || {};
            const tag = district.highlighted ? 'Featured district' : 'District experience';
            const features = Array.isArray(district.features) && district.features.length
                ? district.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')
                : '<li>Hand-finished details</li>';
            const sparkleColor = theme.sparkleColor || theme.sparkle || '#f5dca0';
            const sparkleOpacity = Number(theme.sparkleOpacity) > 0 ? Number(theme.sparkleOpacity) : 0.8;

            return `
                <article class="district-card ${district.highlighted ? 'is-featured' : ''}" style="border-top: 4px solid ${escapeHtml(accent)}; --district-sparkle-color: ${escapeHtml(sparkleColor)}; --district-sparkle-opacity: ${sparkleOpacity};">
                    <div class="district-card-image">
                        <img src="${escapeHtml(district.featuredImage || district.image || 'assets/images/placeholder.jpg')}" alt="${escapeHtml(district.name)} district preview">
                    </div>
                    <div class="district-card-body">
                        <span class="district-tag" style="border-color: ${escapeHtml(accent)}; color: ${escapeHtml(accent)};">${escapeHtml(tag)}</span>
                        <h4>${escapeHtml(district.name)}</h4>
                        <p class="district-tagline">${escapeHtml(district.tagline || 'A sanctuary of craft')}</p>
                        <p>${escapeHtml(district.description || 'A curated district for the Sanctum.')}</p>
                        <ul class="district-features">${features}</ul>
                        <button type="button" class="district-enter-button" data-district-id="${escapeHtml(district.id)}">Enter district</button>
                    </div>
                </article>
            `;
        }).join('');

        districtContainer.querySelectorAll('[data-district-id]').forEach((button) => {
            button.addEventListener('click', function () {
                setSelectedDistrictId(button.dataset.districtId);
                window.location.href = 'districts.html';
            });
        });
    }

    function getSelectedDistrictId() {
        try {
            const stored = localStorage.getItem('bleedlight-selected-district');
            if (stored) {
                return stored;
            }
        } catch (error) {
            return '';
        }

        const districts = getDistricts();
        const active = districts.find((district) => district.active) || districts[0];
        return active ? active.id : '';
    }

    function setSelectedDistrictId(districtId) {
        if (!districtId) {
            return;
        }

        try {
            localStorage.setItem('bleedlight-selected-district', String(districtId));
        } catch (error) {
            // localStorage is optional in some preview contexts.
        }
    }

    function getDistrictById(districtId) {
        const districts = getDistricts();
        return districts.find((district) => String(district.id) === String(districtId)) || districts.find((district) => district.active) || districts[0] || null;
    }

    function renderDistrictPage() {
        const container = document.getElementById('district-page');
        if (!container) {
            return;
        }

        const district = getDistrictById(getSelectedDistrictId()) || getDistricts()[0];
        if (!district) {
            container.innerHTML = '<p class="empty-state">No districts are available yet.</p>';
            return;
        }

        const theme = district.theme || {};
        const catalog = getCatalog();
        const districtProducts = (Array.isArray(district.products) && district.products.length)
            ? district.products
            : catalog.slice(0, 3);
        const sparkleColor = theme.sparkleColor || theme.sparkle || '#f5dca0';
        const sparkleOpacity = Number(theme.sparkleOpacity) > 0 ? Number(theme.sparkleOpacity) : 0.8;

        const listMarkup = districtProducts.map((item) => {
            const image = getPrimaryImage(item);
            const materialOptions = getMaterialOptions(item);
            const validOptions = materialOptions.filter((option) => option.available);
            const optionMarkup = validOptions.length ? validOptions.map((option) => `<option value="${escapeHtml(option.name)}">${escapeHtml(option.name)}</option>`).join('') : '<option value="Classic">Classic</option>';
            return `
                <article class="district-product-card" data-product-id="${escapeHtml(item.id)}">
                    <div class="district-product-image">
                        <img src="${escapeHtml(image)}" alt="${escapeHtml(item.name)} product image">
                    </div>
                    <div class="district-product-body">
                        <h4>${escapeHtml(item.name)}</h4>
                        <p>${escapeHtml(item.description)}</p>
                        <div class="district-product-meta">
                            <strong>${formatPrice(item.price)}</strong>
                            <span>${escapeHtml(item.materials && item.materials.length ? item.materials.filter((material) => material && material.available !== false).map((material) => material.name).slice(0, 2).join(' / ') : 'Classic')}</span>
                        </div>
                        <label class="material-picker">
                            Material
                            <select class="material-select" data-material-select="${escapeHtml(item.id)}">
                                ${optionMarkup}
                            </select>
                        </label>
                        <div class="district-product-actions">
                            <button type="button" class="secondary-button product-link-button" data-product-id="${escapeHtml(item.id)}">View details</button>
                            <button type="button" class="buy-button" data-item-id="${escapeHtml(item.id)}">Add to cart</button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        container.innerHTML = `
            <div class="district-hero" style="--district-bg-start:${escapeHtml(theme.backgroundStart || '#0d1017')}; --district-bg-mid:${escapeHtml(theme.backgroundMid || '#1a1a2a')}; --district-bg-end:${escapeHtml(theme.backgroundEnd || '#43304f')}; --district-accent:${escapeHtml(theme.accent || district.accent || '#d7b6ff')}; --district-glow:${escapeHtml(theme.glow || '#a9d4ff')}; --district-sparkle-color:${escapeHtml(sparkleColor)}; --district-sparkle-opacity:${sparkleOpacity};">
                <div class="district-hero-overlay"></div>
                <div class="district-hero-content">
                    <p class="eyebrow">Bleedlight district</p>
                    <h1>${escapeHtml(district.name)}</h1>
                    <p class="district-intro">${escapeHtml(district.tagline || 'A sanctuary of craft')}</p>
                    <div class="district-hero-actions">
                        <a href="index.html" class="secondary-button district-return-link">Return to Sanctum</a>
                        <a href="#district-products" class="primary-button-link">Browse pieces</a>
                    </div>
                </div>
            </div>
            <section class="district-story shell-panel">
                <div class="district-story-copy">
                    <p class="eyebrow">District lore</p>
                    <h2>${escapeHtml(district.name)}</h2>
                    <p class="district-description">${escapeHtml(district.description || 'A curated district experience for the Sanctum.')}</p>
                    <p>${escapeHtml(district.lore || district.description || 'Lore will be added here in owner tools.')}</p>
                </div>
                <div class="district-feature-list shell-panel">
                    <h3>District traits</h3>
                    <ul>
                        ${(Array.isArray(district.features) && district.features.length ? district.features : ['Hand-finished details']).map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')}
                    </ul>
                </div>
            </section>
            <section id="district-products" class="district-products shell-panel">
                <div class="district-products-header">
                    <div>
                        <p class="eyebrow">Associated pieces</p>
                        <h3>Jewelry from ${escapeHtml(district.name)}</h3>
                    </div>
                    <a href="index.html" class="secondary-button">District directory</a>
                </div>
                <div class="district-product-grid">${listMarkup || '<p class="empty-state">No products have been assigned to this district yet.</p>'}</div>
            </section>
        `;

        container.querySelectorAll('.product-link-button').forEach((button) => {
            button.addEventListener('click', function () {
                openProductPage(button.dataset.productId);
            });
        });

        container.querySelectorAll('.buy-button').forEach((button) => {
            button.addEventListener('click', function () {
                const card = button.closest('.district-product-card');
                const materialSelect = card ? card.querySelector('.material-select') : null;
                const materialChoice = materialSelect ? materialSelect.value : 'Classic';
                addToCart(button.dataset.itemId, materialChoice);
            });
        });
    }

    function renderProductPage() {
        const container = document.getElementById('product-detail');
        if (!container) {
            return;
        }

        const selectedId = new URLSearchParams(window.location.search).get('id');
        const product = getProductById(selectedId) || getCatalog()[0];

        if (!product) {
            container.innerHTML = '<p>That product is not available yet.</p>';
            return;
        }

        const materialOptions = getMaterialOptions(product);
        const galleryImages = (Array.isArray(product.images) && product.images.length ? product.images : [product.image || 'assets/images/placeholder.jpg']).slice(0, 5);
        const materialChoices = materialOptions.filter((option) => option.available).length
            ? materialOptions.filter((option) => option.available)
            : materialOptions;

        container.innerHTML = `
            <div class="product-page-shell">
                <div class="product-gallery">
                    ${galleryImages.map((image, index) => `
                        <div class="product-gallery-item ${index === 0 ? 'is-primary' : ''}">
                            <img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)} detail ${index + 1}">
                        </div>
                    `).join('')}
                </div>
                <div class="product-details">
                    <p class="eyebrow">Signature piece</p>
                    <h1>${escapeHtml(product.name)}</h1>
                    <div class="product-price-row">
                        <strong>${formatPrice(product.price)}</strong>
                        ${product.isProtected ? '<span class="concept-protection">Protected concept</span>' : ''}
                    </div>

                    <div class="product-trust-row">
                        <span>Hand-finished</span>
                        <span>Small-batch</span>
                        <span>Made for ritual wear</span>
                    </div>

                    <p class="product-description">${escapeHtml(product.description)}</p>

                    <div class="product-detail-callout">
                        <strong>Why it feels special</strong>
                        <p>Each piece is designed to carry presence, texture, and intention — meant to be worn, gifted, and returned to often.</p>
                    </div>

                    <label class="material-picker">
                        Material
                        <select class="material-select" data-product-material>
                            ${materialChoices.map((option) => `<option value="${escapeHtml(option.name)}">${escapeHtml(option.name)}</option>`).join('')}
                        </select>
                    </label>

                    <ul class="feature-list">
                        <li>Crafted for everyday devotion</li>
                        <li>Luxury finish with a refined, warm glow</li>
                        <li>Complimentary gift wrapping on selected pieces</li>
                    </ul>

                    <div class="product-actions">
                        <button type="button" class="buy-button" data-product-add="${escapeHtml(product.id)}">Add to cart</button>
                        <a href="shop.html" class="secondary-button product-back-link">Back to shop</a>
                    </div>
                </div>
            </div>
        `;

        const materialSelect = container.querySelector('[data-product-material]');
        const addButton = container.querySelector('[data-product-add]');
        if (addButton) {
            addButton.addEventListener('click', function () {
                addToCart(product.id, materialSelect ? materialSelect.value : 'Classic');
            });
        }
    }

    function renderCatalogGrid() {
        const grid = document.querySelector("#catalog-grid[data-catalog='standard']");

        if (!grid) {
            return;
        }

        const items = getCatalog();
        grid.innerHTML = items.map((item) => {
            const protectedLabel = item.isProtected ? '<span class="concept-protection">Protected</span>' : '';
            const itemImage = getPrimaryImage(item);
            return `
                <article class="collection-card" data-id="${escapeHtml(item.id)}" data-product-id="${escapeHtml(item.id)}">
                    <div class="collection-image">
                        <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
                        ${protectedLabel}
                    </div>
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="card-meta">
                        <span>${formatPrice(item.price)}</span>
                        <button type="button" class="card-link product-link-button" data-product-id="${escapeHtml(item.id)}">View product</button>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll(".collection-card, .product-link-button").forEach((element) => {
            element.addEventListener("click", function (event) {
                const productId = element.dataset.productId || element.closest(".collection-card")?.dataset.productId;
                if (!productId) {
                    return;
                }

                if (event.target.closest("button")) {
                    openProductPage(productId);
                    return;
                }

                openProductPage(productId);
            });
        });
    }

    function renderShopGrid() {
        const grid = document.querySelector("#shop-grid[data-catalog='shop']");

        if (!grid) {
            return;
        }

        const districts = getDistricts();
        const baseItems = getCatalog();
        const groupedSections = districts.length
            ? districts.map((district) => ({
                name: district.name,
                accent: district.accent || '#d9a63a',
                items: Array.isArray(district.products) && district.products.length ? district.products : baseItems.slice(0, 3)
            }))
            : [{ name: 'Sanctum', accent: '#d9a63a', items: baseItems }];

        grid.innerHTML = groupedSections.map((section) => `
            <section class="district-shop-section">
                <div class="district-shop-header">
                    <span class="district-tag" style="border-color: ${escapeHtml(section.accent)}; color: ${escapeHtml(section.accent)};">District</span>
                    <h3>${escapeHtml(section.name)}</h3>
                </div>
                <div class="district-shop-grid">
                    ${section.items.map((item) => {
                        const materialOptions = getMaterialOptions(item);
                        const validOptions = materialOptions.filter((option) => option.available);
                        const optionsMarkup = validOptions.length
                            ? validOptions.map((option) => `<option value="${escapeHtml(option.name)}">${escapeHtml(option.name)}</option>`).join("")
                            : '<option value="Classic">Classic</option>';
                        const protectedLabel = item.isProtected ? '<span class="concept-protection">Protected concept</span>' : '';
                        const itemImage = getPrimaryImage(item);

                        return `
                            <article class="shop-card" data-product-id="${escapeHtml(item.id)}">
                                <div class="shop-image">
                                    <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
                                    ${protectedLabel}
                                </div>
                                <div class="shop-content">
                                    <h4>${escapeHtml(item.name)}</h4>
                                    <p>${escapeHtml(item.description)}</p>
                                    <label class="material-picker">
                                        Material
                                        <select class="material-select" data-material-select="${escapeHtml(item.id)}">
                                            ${optionsMarkup}
                                        </select>
                                    </label>
                                    <div class="shop-meta">
                                        <strong>${formatPrice(item.price)}</strong>
                                        <div class="shop-card-actions">
                                            <button type="button" class="secondary-button product-link-button" data-product-id="${escapeHtml(item.id)}">View</button>
                                            <button type="button" class="buy-button" data-item-id="${escapeHtml(item.id)}">Add to cart</button>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>
        `).join("");

        grid.querySelectorAll(".shop-card").forEach((card) => {
            card.addEventListener("click", function (event) {
                if (event.target.closest("button, select")) {
                    return;
                }
                openProductPage(card.dataset.productId);
            });
        });

        grid.querySelectorAll(".buy-button").forEach((button) => {
            button.addEventListener("click", function () {
                const card = button.closest(".shop-card");
                const materialSelect = card ? card.querySelector(".material-select") : null;
                const materialChoice = materialSelect ? materialSelect.value : 'Classic';
                addToCart(button.dataset.itemId, materialChoice);
            });
        });

        grid.querySelectorAll(".product-link-button").forEach((button) => {
            button.addEventListener("click", function () {
                openProductPage(button.dataset.productId);
            });
        });
    }

    function renderMaterialsPage() {
        const materialsWrap = document.getElementById('materials-library');
        const tutorialWrap = document.getElementById('tutorial-videos');
        const businessWrap = document.getElementById('business-videos');

        if (!materialsWrap && !tutorialWrap && !businessWrap) {
            return;
        }

        const materials = getMaterialsLibrary();
        const tutorials = getTutorialVideos();
        const businessVideos = getBusinessVideos();

        if (materialsWrap) {
            materialsWrap.innerHTML = materials.map((material) => {
                const photo = material.photo ? `<img src="${escapeHtml(material.photo)}" alt="${escapeHtml(material.name)} sample">` : '<div class="media-placeholder">No photo</div>';
                const photoButton = material.photo ? `<button type="button" class="secondary-button small-button" data-material-photo="${escapeHtml(material.name)}">See photo</button>` : '';
                return `
                    <article class="media-card material-card">
                        ${photo}
                        <div class="media-card-body">
                            <h3>${escapeHtml(material.name)}</h3>
                            <p>${escapeHtml(material.description || 'Material details coming soon.')}</p>
                            <div class="media-card-meta">
                                <span>${material.available !== false ? 'Available' : 'Currently unavailable'}</span>
                                ${photoButton}
                            </div>
                        </div>
                    </article>
                `;
            }).join('');
        }

        if (tutorialWrap) {
            tutorialWrap.innerHTML = tutorials.map((video) => renderVideoCard(video)).join('') || '<p class="empty-state">No tutorials yet.</p>';
        }

        if (businessWrap) {
            businessWrap.innerHTML = businessVideos.map((video) => renderVideoCard(video)).join('') || '<p class="empty-state">No business videos yet.</p>';
        }
    }

    function renderVideoCard(video) {
        const url = video && video.url ? video.url : '';
        const type = video && video.type === 'youtube' ? 'youtube' : 'video';
        const embedUrl = type === 'youtube' ? getYouTubeEmbed(url) : url;

        return `
            <article class="media-card video-card">
                <div class="video-frame">
                    ${type === 'youtube' && embedUrl
                        ? `<iframe src="${embedUrl}" title="${escapeHtml(video.title || 'Video')}" allowfullscreen></iframe>`
                        : (url ? `<video controls src="${escapeHtml(url)}" title="${escapeHtml(video.title || 'Video')}"></video>` : '<div class="media-placeholder">No video link</div>')}
                </div>
                <div class="media-card-body">
                    <h3>${escapeHtml(video.title || 'Untitled video')}</h3>
                    <p>${escapeHtml(video.description || 'No description provided.')}</p>
                    <a class="primary-button-link" href="${escapeHtml(url || '#')}" target="_blank" rel="noopener noreferrer">Open video</a>
                </div>
            </article>
        `;
    }

    function getYouTubeEmbed(url) {
        if (!url) {
            return '';
        }

        const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (!match) {
            return url;
        }

        return `https://www.youtube.com/embed/${match[1]}`;
    }

    function updateCartUI() {
        const cartList = document.getElementById("cart-summary");
        const cartTotal = document.getElementById("cart-total");

        if (!cartList || !cartTotal) {
            return;
        }

        const cart = getCart();
        if (!cart.length) {
            cartList.innerHTML = "<li class='empty-state'>Your cart is empty.</li>";
            cartTotal.textContent = formatPrice(0);
            return;
        }

        const total = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
        cartList.innerHTML = cart.map((item) => {
            const materialLabel = item.material ? ` <span class="material-badge">${escapeHtml(item.material)}</span>` : '';
            return `
                <li>
                    <span>${escapeHtml(item.name)}${materialLabel} × ${item.quantity}</span>
                    <div>
                        <strong>${formatPrice(Number(item.price) * Number(item.quantity))}</strong>
                        <button type="button" class="remove-item" data-remove-item="${escapeHtml(item.id)}">Remove</button>
                    </div>
                </li>
            `;
        }).join("");

        cartTotal.textContent = formatPrice(total);

        cartList.querySelectorAll("[data-remove-item]").forEach((button) => {
            button.addEventListener("click", function () {
                removeCartItem(button.dataset.removeItem);
            });
        });
    }

    function renderCheckoutPage() {
        const checkoutList = document.getElementById("checkout-list");
        const checkoutTotal = document.getElementById("checkout-total");

        if (!checkoutList || !checkoutTotal) {
            return;
        }

        const cart = getCart();
        if (!cart.length) {
            checkoutList.innerHTML = "<li class='empty-state'>There is nothing in your cart.</li>";
            checkoutTotal.textContent = formatPrice(0);
            return;
        }

        const total = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
        checkoutList.innerHTML = cart.map((item) => {
            const materialLabel = item.material ? ` (${escapeHtml(item.material)})` : '';
            return `
                <li>
                    <span>${escapeHtml(item.name)}${materialLabel} × ${item.quantity}</span>
                    <strong>${formatPrice(Number(item.price) * Number(item.quantity))}</strong>
                </li>
            `;
        }).join("");
        checkoutTotal.textContent = formatPrice(total);
    }

    function renderOwnerPanel() {
        const panel = document.getElementById("owner-panel") || document.createElement("div");
        if (!document.getElementById("owner-panel")) {
            panel.id = "owner-panel";
            panel.className = "owner-panel";
            document.body.appendChild(panel);
        }

        const collections = getCollections();
        const theme = getTheme();
        const orders = getOrders();

        const materialEditorRow = (material = { name: 'Classic', available: true, stock: 999 }, index = 0) => {
            const stockValue = Number.isFinite(Number(material.stock)) ? Number(material.stock) : 999;
            return `
                <div class="material-row" data-material-index="${index}">
                    <input type="text" data-material-name value="${escapeHtml(material.name || 'Classic')}" placeholder="Material name">
                    <label class="material-toggle">
                        <input type="checkbox" data-material-available ${material.available !== false ? 'checked' : ''}>
                        Available
                    </label>
                    <input type="number" min="0" step="1" data-material-stock value="${stockValue}" placeholder="Stock">
                    <button type="button" class="material-remove" data-action="remove-material-row">Remove</button>
                </div>
            `;
        };

        panel.innerHTML = `
            <div class="owner-header">
                <h3>Owner Tools</h3>
            </div>

            <nav class="owner-tab-nav" aria-label="Owner tools navigation">
                <button type="button" class="owner-tab-button is-active" data-owner-tab="collections">Collections</button>
                <button type="button" class="owner-tab-button" data-owner-tab="districts">Districts</button>
                <button type="button" class="owner-tab-button" data-owner-tab="orders">Orders</button>
                <button type="button" class="owner-tab-button" data-owner-tab="theme">Theme</button>
                <button type="button" class="owner-tab-button" data-owner-tab="materials">Materials</button>
                <button type="button" class="owner-tab-button" data-owner-tab="access">Access</button>
            </nav>

            <div class="owner-layout">
                <div class="owner-section owner-tab-panel is-active" data-owner-panel="collections">
                    <h4>Collections</h4>
                    <div class="owner-list">
                        ${collections.map((collection) => {
                            const items = Array.isArray(collection.items) ? collection.items : [];
                            return `
                                <div class="owner-collection" data-collection-id="${escapeHtml(collection.id)}">
                                    <div class="owner-row">
                                        <label>
                                            Collection name
                                            <input data-collection-field="name" value="${escapeHtml(collection.name)}" type="text">
                                        </label>
                                        <label>
                                            Collection ID
                                            <input data-collection-field="id" value="${escapeHtml(collection.id)}" type="text">
                                        </label>
                                    </div>
                                    <label>
                                        Collection description
                                        <textarea data-collection-field="description">${escapeHtml(collection.description)}</textarea>
                                    </label>

                                    <div class="owner-item-list">
                                        ${items.map((item) => `
                                            <div class="owner-item">
                                                <div class="owner-row">
                                                    <label>
                                                        Name
                                                        <input data-item-field="name" value="${escapeHtml(item.name)}" type="text">
                                                    </label>
                                                    <label>
                                                        Price
                                                        <input data-item-field="price" value="${escapeHtml(item.price)}" type="number" min="0" step="1">
                                                    </label>
                                                </div>
                                                <label>
                                                    Image URL
                                                    <input data-item-field="image" value="${escapeHtml(item.image)}" type="text">
                                                </label>
                                                <label class="upload-label">
                                                    Upload product image
                                                    <input type="file" accept="image/*" capture="environment" data-upload-target="image">
                                                </label>
                                                <label>
                                                    Description
                                                    <textarea data-item-field="description">${escapeHtml(item.description)}</textarea>
                                                </label>
                                                <div class="material-editor">
                                                    <div class="material-list-editor">
                                                        ${(Array.isArray(item.materials) && item.materials.length ? item.materials : [{ name: 'Classic', available: true, stock: 999 }]).map((material, materialIndex) => materialEditorRow(material, materialIndex)).join("")}
                                                    </div>
                                                    <button type="button" class="secondary-button small-button" data-action="add-material-to-item">Add material</button>
                                                </div>
                                                <label class="checkbox-row">
                                                    <input data-item-field="isProtected" type="checkbox" ${item.isProtected ? 'checked' : ''}>
                                                    Protected concept
                                                </label>
                                                <label>
                                                    Concept note
                                                    <input data-item-field="conceptNote" value="${escapeHtml(item.conceptNote || 'Protected concept')}" type="text">
                                                </label>
                                                <input type="hidden" data-item-field="id" value="${escapeHtml(item.id)}">
                                            </div>
                                        `).join("")}
                                    </div>

                                    <div class="owner-actions compact">
                                        <button type="button" class="secondary-button" data-action="add-item-to-collection" data-collection-id="${escapeHtml(collection.id)}">Add item</button>
                                    </div>
                                </div>
                            `;
                        }).join("")}
                    </div>
                    <div class="owner-actions">
                        <button type="button" class="secondary-button" data-action="add-collection">Add collection</button>
                        <button type="button" data-action="save-collections">Save collections</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="districts">
                    <h4>District storefronts</h4>
                    <div class="owner-list">
                        ${getDistricts().map((district, index) => `
                            <div class="owner-item" data-district-index="${index}">
                                <div class="owner-row">
                                    <label>
                                        District name
                                        <input type="text" data-district-field="name" value="${escapeHtml(district.name || 'New district')}">
                                    </label>
                                    <label>
                                        District ID
                                        <input type="text" data-district-field="id" value="${escapeHtml(district.id || 'new-district')}">
                                    </label>
                                </div>
                                <label>
                                    Tagline
                                    <input type="text" data-district-field="tagline" value="${escapeHtml(district.tagline || '')}">
                                </label>
                                <label>
                                    Featured image URL
                                    <input type="text" data-district-field="featuredImage" value="${escapeHtml(district.featuredImage || '')}">
                                </label>
                                <label class="upload-label">
                                    Upload district image
                                    <input type="file" accept="image/*" capture="environment" data-upload-target="featuredImage">
                                </label>
                                <label>
                                    Intro / description
                                    <textarea data-district-field="description">${escapeHtml(district.description || '')}</textarea>
                                </label>
                                <label>
                                    District lore
                                    <textarea data-district-field="lore">${escapeHtml(district.lore || '')}</textarea>
                                </label>
                                <label>
                                    District traits (one per line)
                                    <textarea data-district-field="features">${escapeHtml(Array.isArray(district.features) ? district.features.join('\n') : '')}</textarea>
                                </label>
                                <div class="theme-grid">
                                    <label>
                                        Accent
                                        <input type="color" data-district-field="accent" value="${escapeHtml(district.accent || '#d9a63a')}">
                                    </label>
                                    <label>
                                        Glow color
                                        <input type="color" data-district-field="sparkleColor" value="${escapeHtml((district.theme && district.theme.sparkleColor) || (district.theme && district.theme.sparkle) || '#f5dca0')}">
                                    </label>
                                    <label>
                                        Background start
                                        <input type="color" data-district-field="backgroundStart" value="${escapeHtml((district.theme && district.theme.backgroundStart) || '#0d1017')}">
                                    </label>
                                    <label>
                                        Background mid
                                        <input type="color" data-district-field="backgroundMid" value="${escapeHtml((district.theme && district.theme.backgroundMid) || '#1a1a2a')}">
                                    </label>
                                    <label>
                                        Background end
                                        <input type="color" data-district-field="backgroundEnd" value="${escapeHtml((district.theme && district.theme.backgroundEnd) || '#43304f')}">
                                    </label>
                                    <label class="full-width">
                                        Sparkle opacity
                                        <input type="range" min="0.1" max="1" step="0.05" data-district-field="sparkleOpacity" value="${Number((district.theme && district.theme.sparkleOpacity) || 0.8).toFixed(2)}">
                                    </label>
                                </div>
                                <label class="checkbox-row">
                                    <input type="checkbox" data-district-field="highlighted" ${district.highlighted ? 'checked' : ''}>
                                    Show as featured district
                                </label>
                                <label class="checkbox-row">
                                    <input type="checkbox" data-district-field="active" ${district.active ? 'checked' : ''}>
                                    Active district landing view
                                </label>
                            </div>
                        `).join('') || '<p class="empty-state">No districts yet.</p>'}
                    </div>
                    <div class="owner-actions compact">
                        <button type="button" class="secondary-button" data-action="add-district">Add district</button>
                        <button type="button" data-action="save-districts">Save districts</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="orders">
                    <h4>Recent orders</h4>
                    <div class="owner-list">
                        ${orders.length ? orders.map((order) => `
                            <div class="owner-order" data-order-id="${escapeHtml(order.id || 'order')}" data-order-status-value="${escapeHtml(order.status || 'new')}">
                                <div class="owner-order-top">
                                    <strong>#${escapeHtml(order.id || 'order')}</strong>
                                    <select data-order-status>
                                        <option value="new" ${order.status === 'new' ? 'selected' : ''}>New</option>
                                        <option value="paid" ${order.status === 'paid' ? 'selected' : ''}>Paid</option>
                                        <option value="fulfilled" ${order.status === 'fulfilled' ? 'selected' : ''}>Fulfilled</option>
                                    </select>
                                </div>
                                <div class="owner-order-meta">
                                    <span>${escapeHtml(order.customerName || 'Customer')}</span>
                                    <span>${escapeHtml(order.email || '')}</span>
                                    <span>${escapeHtml(order.paymentMethod || 'Payment')}</span>
                                    <span>${escapeHtml(formatPrice(order.total || 0))}</span>
                                </div>
                                <ul class="owner-order-item-list">
                                    ${(Array.isArray(order.items) ? order.items : []).map((item) => `
                                        <li>${escapeHtml(item.name || 'Item')} ${item.quantity ? `× ${item.quantity}` : ''} ${item.material ? `· ${escapeHtml(item.material)}` : ''}</li>
                                    `).join('')}
                                </ul>
                                <div class="owner-actions compact">
                                    <button type="button" class="secondary-button small-button" data-action="delete-order" data-order-id="${escapeHtml(order.id || 'order')}">Delete</button>
                                </div>
                            </div>
                        `).join('') : '<p class="empty-state">No orders yet.</p>'}
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="theme">
                    <h4>Brand Theme</h4>
                    <div class="theme-grid">
                        <label>
                            Background start
                            <input type="color" data-theme-field="backgroundStart" value="${escapeHtml(theme.backgroundStart || '#1d0805')}">
                        </label>
                        <label>
                            Background mid
                            <input type="color" data-theme-field="backgroundMid" value="${escapeHtml(theme.backgroundMid || '#4a180f')}">
                        </label>
                        <label>
                            Background end
                            <input type="color" data-theme-field="backgroundEnd" value="${escapeHtml(theme.backgroundEnd || '#7a3f17')}">
                        </label>
                        <label>
                            Accent
                            <input type="color" data-theme-field="accent" value="${escapeHtml(theme.accent || '#d9a63a')}">
                        </label>
                        <label>
                            Glow
                            <input type="color" data-theme-field="glow" value="${escapeHtml(theme.glow || '#ffc966')}">
                        </label>
                        <label>
                            Body text
                            <input type="color" data-theme-field="text" value="${escapeHtml(theme.text || '#f9f2e8')}">
                        </label>
                        <label>
                            Heading text
                            <input type="color" data-theme-field="headingColor" value="${escapeHtml(theme.headingColor || '#f8deae')}">
                        </label>
                        <label>
                            Muted text
                            <input type="color" data-theme-field="mutedText" value="${escapeHtml(theme.mutedText || 'rgba(243, 226, 195, 0.82)')}">
                        </label>
                        <label>
                            Border tone
                            <input type="color" data-theme-field="borderColor" value="${escapeHtml(theme.borderColor || 'rgba(255, 130, 160, 0.42)')}">
                        </label>
                        <label>
                            Panel border
                            <input type="color" data-theme-field="panelBorder" value="${escapeHtml(theme.panelBorder || 'rgba(255, 172, 92, 0.36)')}">
                        </label>
                        <label class="full-width">
                            Brand name
                            <input type="text" data-theme-field="brandName" value="${escapeHtml(theme.brandName || 'Bleedlight Sanctum')}">
                        </label>
                        <label class="full-width">
                            Motion speed (sec)
                            <input type="range" min="8" max="30" step="1" data-theme-field="motionSpeed" value="${Number(theme.motionSpeed) || 18}">
                        </label>
                        <label class="checkbox-row full-width">
                            <input type="checkbox" data-theme-field="showSparkles" ${theme.showSparkles === false ? '' : 'checked'}>
                            Show sparkle effect
                        </label>
                    </div>
                    <div class="owner-actions">
                        <button type="button" data-action="save-theme">Save theme</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="materials">
                    <h4>Materials & media</h4>
                    <div class="owner-list">
                        ${getMaterialsLibrary().map((material, index) => `
                            <div class="owner-item" data-material-index="${index}">
                                <div class="owner-row owner-inline-actions">
                                    <label class="full-width">
                                        Material name
                                        <input type="text" data-material-field="name" value="${escapeHtml(material.name || 'Classic')}">
                                    </label>
                                    <button type="button" class="secondary-button small-button" data-action="remove-material-library-item" data-material-index="${index}">Remove</button>
                                </div>
                                <label>
                                    Photo URL
                                    <input type="text" data-material-field="photo" value="${escapeHtml(material.photo || '')}">
                                </label>
                                <label>
                                    Description
                                    <textarea data-material-field="description">${escapeHtml(material.description || '')}</textarea>
                                </label>
                                <label class="checkbox-row">
                                    <input type="checkbox" data-material-field="available" ${material.available !== false ? 'checked' : ''}>
                                    Material available
                                </label>
                                <label>
                                    Stock
                                    <input type="number" min="0" step="1" data-material-field="stock" value="${Number(material.stock) || 999}">
                                </label>
                            </div>
                        `).join('') || '<p class="empty-state">No materials added yet.</p>'}
                        <div class="owner-actions compact">
                            <button type="button" class="secondary-button" data-action="add-material-library-item">Add material</button>
                            <button type="button" data-action="save-material-library">Save materials</button>
                        </div>
                    </div>

                    <div class="owner-list">
                        <h4>Tutorial videos</h4>
                        ${getTutorialVideos().map((video) => `
                            <div class="owner-item">
                                <label>
                                    Title
                                    <input type="text" data-video-field="title" value="${escapeHtml(video.title || '')}">
                                </label>
                                <label>
                                    Video URL
                                    <input type="text" data-video-field="url" value="${escapeHtml(video.url || '')}">
                                </label>
                                <label>
                                    Description
                                    <textarea data-video-field="description">${escapeHtml(video.description || '')}</textarea>
                                </label>
                            </div>
                        `).join('') || '<p class="empty-state">No tutorial videos yet.</p>'}
                        <div class="owner-actions compact">
                            <button type="button" class="secondary-button" data-action="add-tutorial-video">Add tutorial video</button>
                            <button type="button" data-action="save-tutorial-videos">Save tutorials</button>
                        </div>
                    </div>

                    <div class="owner-list">
                        <h4>Business videos</h4>
                        ${getBusinessVideos().map((video) => `
                            <div class="owner-item">
                                <label>
                                    Title
                                    <input type="text" data-business-video-field="title" value="${escapeHtml(video.title || '')}">
                                </label>
                                <label>
                                    Video URL
                                    <input type="text" data-business-video-field="url" value="${escapeHtml(video.url || '')}">
                                </label>
                                <label>
                                    Description
                                    <textarea data-business-video-field="description">${escapeHtml(video.description || '')}</textarea>
                                </label>
                            </div>
                        `).join('') || '<p class="empty-state">No business videos yet.</p>'}
                        <div class="owner-actions compact">
                            <button type="button" class="secondary-button" data-action="add-business-video">Add business video</button>
                            <button type="button" data-action="save-business-videos">Save business videos</button>
                        </div>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="access">
                    <h4>Owner access</h4>
                    <div class="theme-grid">
                        <label class="full-width">
                            Current password
                            <input type="password" id="owner-current-password" placeholder="Enter current password">
                        </label>
                        <label class="full-width">
                            New password
                            <input type="password" id="owner-new-password" placeholder="Choose a new password">
                        </label>
                        <label class="full-width">
                            Confirm password
                            <input type="password" id="owner-confirm-password" placeholder="Repeat password">
                        </label>
                    </div>
                    <p class="security-note">For full SMS verification, connect Twilio or Firebase Auth. This demo stores the owner override locally in the browser for easy editing from one device.</p>
                    <div class="owner-actions">
                        <button type="button" data-action="change-owner-password">Update password</button>
                    </div>
                </div>
            </div>
        `;

        panel.querySelectorAll("[data-order-status]").forEach((select) => {
            select.addEventListener("change", function () {
                const orderId = select.closest(".owner-order")?.dataset.orderId;
                if (!orderId) {
                    return;
                }
                const nextOrders = getOrders().map((order) => {
                    if (String(order.id) !== String(orderId)) {
                        return order;
                    }
                    return {
                        ...order,
                        status: String(select.value)
                    };
                });
                saveOrders(nextOrders);
                renderOwnerPanel();
            });
        });

        panel.classList.add("is-open");

        panel.querySelectorAll(".owner-tab-button").forEach((button) => {
            button.addEventListener("click", function () {
                const selectedTab = button.dataset.ownerTab;
                panel.querySelectorAll(".owner-tab-button").forEach((tab) => tab.classList.toggle("is-active", tab === button));
                panel.querySelectorAll(".owner-tab-panel").forEach((panelSection) => {
                    const shouldShow = panelSection.dataset.ownerPanel === selectedTab;
                    panelSection.style.display = shouldShow ? "block" : "none";
                    panelSection.classList.toggle("is-active", shouldShow);
                });
            });
        });

        panel.querySelectorAll(".owner-tab-panel").forEach((panelSection) => {
            const isActive = panelSection.dataset.ownerPanel === "collections";
            panelSection.style.display = isActive ? "block" : "none";
            panelSection.classList.toggle("is-active", isActive);
        });

        attachMediaUploadHandlers();

        panel.querySelectorAll("button[data-action]").forEach((button) => {
            button.addEventListener("click", function (event) {
                const target = event.currentTarget;
                const action = target.dataset.action;

                if (action === "delete-order") {
                    const orderId = target.dataset.orderId;
                    const nextOrders = getOrders().filter((order) => String(order.id) !== String(orderId));
                    saveOrders(nextOrders);
                    renderOwnerPanel();
                    return;
                }

                if (action === "add-district") {
                    const nextDistricts = getDistricts();
                    nextDistricts.push({
                        id: 'district-' + Date.now(),
                        name: 'New district',
                        tagline: 'A fresh district with a new rhythm.',
                        description: 'Describe this district.',
                        lore: 'Add district lore here.',
                        featuredImage: 'assets/images/placeholder.jpg',
                        accent: '#d9a63a',
                        features: ['New identity', 'Curated ritual pieces'],
                        highlighted: false,
                        active: false,
                        theme: {
                            backgroundStart: '#100b13',
                            backgroundMid: '#2b1832',
                            backgroundEnd: '#4c3552',
                            accent: '#d9a63a',
                            accentStrong: '#f8d98d',
                            glow: '#ffc966',
                            surface: 'rgba(40, 17, 8, 0.63)',
                            text: '#f9f2e8',
                            headingColor: '#f8deae',
                            mutedText: 'rgba(243, 226, 195, 0.82)',
                            borderColor: 'rgba(255, 130, 160, 0.42)',
                            panelBorder: 'rgba(255, 172, 92, 0.36)',
                            sparkle: 'rgba(255, 221, 155, 0.95)'
                        }
                    });
                    saveDistricts(nextDistricts);
                    renderOwnerPanel();
                    renderDistrictShowcase();
                    return;
                }

                if (action === "save-districts") {
                    const nextDistricts = Array.from(panel.querySelectorAll('[data-district-index]')).map((districtRow) => {
                        const district = {};
                        districtRow.querySelectorAll('[data-district-field]').forEach((field) => {
                            const key = field.dataset.districtField;
                            const value = field.type === 'checkbox' ? field.checked : field.value;
                            district[key] = value;
                        });

                        const features = String(district.features || '').split(/\n|,/).map((item) => item.trim()).filter(Boolean);
                        const theme = {
                            backgroundStart: district.backgroundStart || '#0d1017',
                            backgroundMid: district.backgroundMid || '#1a1a2a',
                            backgroundEnd: district.backgroundEnd || '#43304f',
                            accent: district.accent || '#d7b6ff',
                            accentStrong: '#f0d6ff',
                            glow: '#a9d4ff',
                            surface: 'rgba(20, 14, 27, 0.72)',
                            text: '#f9f2ff',
                            headingColor: '#f2d8ff',
                            mutedText: 'rgba(227, 214, 245, 0.8)',
                            borderColor: 'rgba(174, 130, 255, 0.52)',
                            panelBorder: 'rgba(184, 156, 255, 0.4)',
                            sparkle: district.sparkleColor || '#f5dca0',
                            sparkleColor: district.sparkleColor || '#f5dca0',
                            sparkleOpacity: Number(district.sparkleOpacity) > 0 ? Number(district.sparkleOpacity) : 0.8
                        };

                        return {
                            id: String(district.id || 'district-' + Date.now()).trim(),
                            name: String(district.name || 'New district').trim(),
                            tagline: String(district.tagline || '').trim(),
                            description: String(district.description || '').trim(),
                            lore: String(district.lore || '').trim(),
                            featuredImage: String(district.featuredImage || 'assets/images/placeholder.jpg').trim(),
                            accent: String(district.accent || '#d9a63a').trim(),
                            theme,
                            features: features.length ? features : ['Hand-finished details'],
                            highlighted: Boolean(district.highlighted),
                            active: Boolean(district.active)
                        };
                    });

                    saveDistricts(nextDistricts);
                    renderOwnerPanel();
                    renderDistrictShowcase();
                    alert('Districts saved.');
                    return;
                }

                if (action === "add-collection") {
                    const nextCollections = getCollections();
                    nextCollections.push({
                        id: 'new-collection-' + Date.now(),
                        name: 'New collection',
                        description: 'Describe your next collection.',
                        items: [{
                            id: 'new-item-' + Date.now(),
                            name: 'New piece',
                            image: 'assets/images/placeholder.jpg',
                            description: 'Describe this item.',
                            price: 0,
                            materials: [{ name: 'Classic', available: true, stock: 999 }],
                            isProtected: false,
                            conceptNote: 'Protected concept'
                        }]
                    });
                    saveCollections(nextCollections);
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
                    return;
                }

                if (action === "add-item-to-collection") {
                    const collectionId = target.dataset.collectionId;
                    const collection = getCollectionById(collectionId);
                    if (!collection) {
                        return;
                    }
                    const nextCollections = getCollections();
                    const match = nextCollections.find((entry) => entry.id === collectionId);
                    if (!match) {
                        return;
                    }
                    match.items.push({
                        id: 'custom-item-' + Date.now(),
                        name: 'New piece',
                        image: 'assets/images/placeholder.jpg',
                        description: 'Edit this description.',
                        price: 0,
                        materials: [{ name: 'Classic', available: true, stock: 999 }],
                        isProtected: false,
                        conceptNote: 'Protected concept'
                    });
                    saveCollections(nextCollections);
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
                    return;
                }

                if (action === "add-material-to-item") {
                    const ownerItem = target.closest('.owner-item');
                    const materialList = ownerItem?.querySelector('.material-list-editor');
                    if (!materialList) {
                        return;
                    }

                    materialList.insertAdjacentHTML('beforeend', `
                        <div class="material-row" data-material-index="${materialList.children.length}">
                            <input type="text" data-material-name value="Classic" placeholder="Material name">
                            <label class="material-toggle">
                                <input type="checkbox" data-material-available checked>
                                Available
                            </label>
                            <input type="number" min="0" step="1" data-material-stock value="999" placeholder="Stock">
                            <button type="button" class="material-remove" data-action="remove-material-row">Remove</button>
                        </div>
                    `);
                    return;
                }

                if (action === "remove-material-row") {
                    const row = target.closest('.material-row');
                    if (!row) {
                        return;
                    }

                    const list = row.parentElement;
                    if (!list || list.querySelectorAll('.material-row').length <= 1) {
                        return;
                    }

                    row.remove();
                    return;
                }

                if (action === "save-collections") {
                    const nextCollections = Array.from(panel.querySelectorAll('.owner-collection')).map((collectionRow) => {
                        const collection = {};
                        collectionRow.querySelectorAll('[data-collection-field]').forEach((field) => {
                            collection[field.dataset.collectionField] = field.value;
                        });

                        const items = Array.from(collectionRow.querySelectorAll('.owner-item')).map((itemRow) => {
                            const item = {};
                            const itemValues = {};
                            itemRow.querySelectorAll('[data-item-field]').forEach((field) => {
                                const fieldName = field.dataset.itemField;
                                if (field.type === 'checkbox') {
                                    itemValues[fieldName] = field.checked;
                                } else {
                                    itemValues[fieldName] = field.value;
                                }
                            });

                            const materialList = Array.from(itemRow.querySelectorAll('.material-row')).map((materialRow) => {
                                const name = materialRow.querySelector('[data-material-name]')?.value || 'Classic';
                                const available = materialRow.querySelector('[data-material-available]')?.checked !== false;
                                const rawStock = materialRow.querySelector('[data-material-stock]')?.value;
                                const stock = Number.isFinite(Number(rawStock)) ? Number(rawStock) : 999;

                                return {
                                    name: String(name).trim() || 'Classic',
                                    available: available && stock > 0,
                                    stock: Math.max(0, stock)
                                };
                            }).filter((material) => String(material.name || '').trim().length > 0);

                            item.id = String(itemValues.id || itemValues.name || 'item-' + Date.now()).trim();
                            item.name = itemValues.name || 'Untitled piece';
                            item.image = itemValues.image || 'assets/images/placeholder.jpg';
                            item.description = itemValues.description || 'A handcrafted piece for the Sanctum.';
                            item.price = Number(itemValues.price) || 0;
                            item.materials = normaliseMaterialList(materialList.length ? materialList : [{ name: 'Classic', available: true, stock: 999 }]);
                            item.isProtected = Boolean(itemValues.isProtected);
                            item.conceptNote = itemValues.conceptNote || 'Protected concept';
                            return item;
                        });

                        return {
                            id: String(collection.id || collection.name || 'collection-' + Date.now()).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                            name: collection.name || 'New collection',
                            description: collection.description || 'Describe your next collection.',
                            items
                        };
                    });

                    saveCollections(nextCollections);
                    renderCatalogGrid();
                    renderShopGrid();
                    renderOwnerPanel();
                    alert('Collections saved.');
                    return;
                }

                if (action === "save-theme") {
                    const nextTheme = {};
                    panel.querySelectorAll('[data-theme-field]').forEach((field) => {
                        const key = field.dataset.themeField;
                        const value = field.type === 'checkbox' ? field.checked : field.value;
                        if (key === 'motionSpeed') {
                            nextTheme[key] = Number(value);
                        } else if (key === 'showSparkles') {
                            nextTheme[key] = Boolean(value);
                        } else {
                            nextTheme[key] = value;
                        }
                    });

                    if (!nextTheme.headingColor) {
                        nextTheme.headingColor = '#f8deae';
                    }
                    if (!nextTheme.mutedText) {
                        nextTheme.mutedText = 'rgba(243, 226, 195, 0.82)';
                    }
                    if (!nextTheme.borderColor) {
                        nextTheme.borderColor = 'rgba(255, 130, 160, 0.42)';
                    }
                    if (!nextTheme.panelBorder) {
                        nextTheme.panelBorder = 'rgba(255, 172, 92, 0.36)';
                    }

                    const savedTheme = saveTheme(nextTheme);
                    applyTheme(savedTheme);
                    alert('Theme updated.');
                    return;
                }

                if (action === "add-material-library-item") {
                    const nextMaterials = getMaterialsLibrary();
                    nextMaterials.push({
                        id: `material-${Date.now()}`,
                        name: 'New material',
                        description: 'Describe this material.',
                        photo: '',
                        available: true,
                        stock: 999
                    });
                    saveMaterialsLibrary(nextMaterials);
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "remove-material-library-item") {
                    const index = Number(target.dataset.materialIndex);
                    if (!Number.isInteger(index)) {
                        return;
                    }

                    const nextMaterials = getMaterialsLibrary().filter((_, materialIndex) => materialIndex !== index);
                    saveMaterialsLibrary(nextMaterials);
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "save-material-library") {
                    const nextMaterials = Array.from(panel.querySelectorAll('.owner-item[data-material-index]')).map((item) => {
                        const entry = {};
                        item.querySelectorAll('[data-material-field]').forEach((field) => {
                            const key = field.dataset.materialField;
                            const value = field.type === 'checkbox' ? field.checked : field.value;
                            entry[key] = value;
                        });
                        return entry;
                    });

                    const materialEntries = nextMaterials.map((material, index) => ({
                        id: material.id || `material-${index + 1}`,
                        name: String(material.name || `Material ${index + 1}`).trim() || `Material ${index + 1}`,
                        description: String(material.description || ''),
                        photo: String(material.photo || ''),
                        available: material.available !== false,
                        stock: Number(material.stock) || 999
                    }));
                    saveMaterialsLibrary(materialEntries);
                    renderMaterialsPage();
                    renderOwnerPanel();
                    alert('Material library saved.');
                    return;
                }

                if (action === "add-tutorial-video") {
                    const nextVideos = getTutorialVideos();
                    nextVideos.push({ id: `tutorial-${Date.now()}`, title: 'New tutorial', description: 'Describe this tutorial.', url: '', type: 'youtube' });
                    saveTutorialVideos(nextVideos);
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "save-tutorial-videos") {
                    const nextVideos = Array.from(panel.querySelectorAll('[data-video-field]')).reduce((items, field) => {
                        const item = field.closest('.owner-item');
                        const itemIndex = item ? Array.from(item.parentElement.children).indexOf(item) : 0;
                        if (!items[itemIndex]) {
                            items[itemIndex] = {};
                        }
                        items[itemIndex][field.dataset.videoField] = field.value;
                        return items;
                    }, []);
                    saveTutorialVideos(nextVideos.map((item) => ({...item, type: 'youtube'})));
                    renderOwnerPanel();
                    renderMaterialsPage();
                    alert('Tutorial videos saved.');
                    return;
                }

                if (action === "add-business-video") {
                    const nextVideos = getBusinessVideos();
                    nextVideos.push({ id: `business-${Date.now()}`, title: 'New business video', description: 'Describe this video.', url: '', type: 'youtube' });
                    saveBusinessVideos(nextVideos);
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "save-business-videos") {
                    const nextVideos = Array.from(panel.querySelectorAll('[data-business-video-field]')).reduce((items, field) => {
                        const item = field.closest('.owner-item');
                        const itemIndex = item ? Array.from(item.parentElement.children).indexOf(item) : 0;
                        if (!items[itemIndex]) {
                            items[itemIndex] = {};
                        }
                        items[itemIndex][field.dataset.businessVideoField] = field.value;
                        return items;
                    }, []);
                    saveBusinessVideos(nextVideos.map((item) => ({...item, type: 'youtube'})));
                    renderOwnerPanel();
                    renderMaterialsPage();
                    alert('Business videos saved.');
                    return;
                }

                if (action === "change-owner-password") {
                    const currentPassword = document.getElementById('owner-current-password')?.value || '';
                    const newPassword = document.getElementById('owner-new-password')?.value || '';
                    const confirmPassword = document.getElementById('owner-confirm-password')?.value || '';
                    const current = getOwnerPassword();

                    if (currentPassword !== current) {
                        alert('Current password is incorrect.');
                        return;
                    }

                    if (!newPassword || newPassword.length < 6) {
                        alert('New password must be at least 6 characters.');
                        return;
                    }

                    if (newPassword !== confirmPassword) {
                        alert('Passwords do not match.');
                        return;
                    }

                    setOwnerPassword(newPassword);
                    alert('Owner password updated.');
                    document.getElementById('owner-current-password').value = '';
                    document.getElementById('owner-new-password').value = '';
                    document.getElementById('owner-confirm-password').value = '';
                    return;
                }
            });
        });

        panel.classList.add("is-open");
    }

    async function syncFromBackend() {
        try {
            const response = await fetch('/api/site-data');
            if (!response.ok) {
                return;
            }

            const payload = await response.json();
            if (!payload || typeof payload !== 'object') {
                return;
            }

            if (Array.isArray(payload.catalog)) {
                localStorage.setItem('bleedlight-sanctum-items', JSON.stringify(payload.catalog));
            }
            if (Array.isArray(payload.collections)) {
                localStorage.setItem('bleedlight-sanctum-collections', JSON.stringify(payload.collections));
            }
            if (Array.isArray(payload.districts)) {
                localStorage.setItem('bleedlight-sanctum-districts', JSON.stringify(payload.districts));
            }
            if (payload.theme) {
                localStorage.setItem('bleedlight-sanctum-theme', JSON.stringify(payload.theme));
            }
            if (payload.ownerPassword) {
                localStorage.setItem('bleedlight-owner-password', String(payload.ownerPassword));
            }
            if (Array.isArray(payload.orders)) {
                localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
            }
        } catch (error) {
            // Backend is optional for local-only previews.
        }
    }

    async function syncOrdersFromBackend() {
        try {
            const response = await fetch('/api/orders');
            if (!response.ok) {
                return;
            }

            const payload = await response.json();
            if (payload && Array.isArray(payload.orders)) {
                localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
            }
        } catch (error) {
            // Backend order storage is optional during local-only previewing.
        }
    }

    function openOwnerTools() {
        if (document.body.dataset.page === 'owner') {
            if (!isOwnerLoggedIn()) {
                const passwordAttempt = window.prompt("Enter owner password");

                if (passwordAttempt === getOwnerPassword()) {
                    setOwnerLoggedIn(true);
                    renderOwnerPanel();
                    return;
                }

                alert("Access denied.");
                return;
            }

            renderOwnerPanel();
            return;
        }

        const ownerTab = window.open('owner.html', '_blank', 'noopener,noreferrer');
        if (ownerTab) {
            ownerTab.focus();
            return;
        }

        if (!isOwnerLoggedIn()) {
            const passwordAttempt = window.prompt("Enter owner password");

            if (passwordAttempt === getOwnerPassword()) {
                setOwnerLoggedIn(true);
                renderOwnerPanel();
                return;
            }

            alert("Access denied.");
            return;
        }

        renderOwnerPanel();
    }

    function initialiseOwnerControls() {
        if (document.getElementById("owner-trigger")) {
            return;
        }

        const ownerTrigger = document.createElement("button");
        ownerTrigger.type = "button";
        ownerTrigger.id = "owner-trigger";
        ownerTrigger.className = "owner-trigger";
        ownerTrigger.setAttribute("aria-label", "Owner tools");
        ownerTrigger.innerHTML = '<img src="assets/logo.svg" alt="Owner tools" />';
        document.body.appendChild(ownerTrigger);

        ownerTrigger.addEventListener("click", openOwnerTools);
    }

    function initialiseNav() {
        if (navToggle && navMenu) {
            if (navToggle.parentElement === navMenu) {
                navMenu.parentNode.insertBefore(navToggle, navMenu);
            }

            const updateNavState = function () {
                const isOpen = body.classList.contains("nav-open");
                if (window.innerWidth <= 840) {
                    navMenu.style.transform = isOpen ? "translateX(0)" : "translateX(-105%)";
                    navMenu.style.opacity = isOpen ? '1' : '0';
                    navMenu.style.visibility = isOpen ? 'visible' : 'hidden';
                } else {
                    navMenu.style.transform = "none";
                    navMenu.style.opacity = '1';
                    navMenu.style.visibility = 'visible';
                }
            };

            navToggle.addEventListener("click", function () {
                const isOpen = body.classList.toggle("nav-open");
                navToggle.classList.toggle("is-open", isOpen);
                navToggle.setAttribute("aria-expanded", String(isOpen));
                updateNavState();
            });

            navLinks.forEach(function (link) {
                link.addEventListener("click", function () {
                    body.classList.remove("nav-open");
                    navToggle.classList.remove("is-open");
                    navToggle.setAttribute("aria-expanded", "false");
                    updateNavState();
                });
            });

            window.addEventListener("resize", updateNavState);
            updateNavState();
        }
    }

    function initialiseContactForm() {
        if (contactForm && formStatus) {
            contactForm.addEventListener("submit", function (event) {
                event.preventDefault();

                if (!contactForm.checkValidity()) {
                    contactForm.reportValidity();
                    return;
                }

                const formData = new FormData(contactForm);
                const name = String(formData.get('name') || 'friend').trim();
                const email = String(formData.get('email') || '').trim();
                const requestType = String(formData.get('request-type') || 'custom jewelry request').trim();
                const message = String(formData.get('message') || '').trim();
                const subject = encodeURIComponent(`Bleedlight Sanctum request - ${requestType}`);
                const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email || 'Not provided'}\nRequest type: ${requestType}\n\n${message}`
                );

                window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
                formStatus.textContent = "The Sanctum has received your message. We’ll be in touch shortly.";
                formStatus.style.color = "#f5d6e4";
                contactForm.reset();
            });
        }
    }

    function initialiseLanding() {
        if (enterButton && title && subtitle && landing && sanctum) {
            enterButton.addEventListener("click", function () {
                title.textContent = "Welcome, Traveler.";
                subtitle.textContent = "The Sanctum Awaits.";

                enterButton.classList.add("portal-awaken");
                body.classList.add("portal-active");

                setTimeout(function () {
                    landing.classList.add("fade-out");
                }, 1500);

                setTimeout(function () {
                    landing.style.display = "none";
                    sanctum.classList.add("show-sanctum");
                }, 2500);
            });
        }
    }

    function initialiseCheckoutForm() {
        if (!checkoutForm || !checkoutStatus) {
            return;
        }

        const paymentInputs = checkoutForm.querySelectorAll("input[name='payment-method']");
        const paymentDetails = checkoutForm.querySelectorAll(".payment-detail");

        paymentInputs.forEach((input) => {
            input.addEventListener("change", function () {
                paymentDetails.forEach((detail) => {
                    const shouldShow = detail.dataset.paymentDetail === input.value;
                    detail.hidden = !shouldShow;
                });
            });
        });

        checkoutForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!checkoutForm.checkValidity()) {
                checkoutForm.reportValidity();
                return;
            }

            const cart = getCart();
            if (!cart.length) {
                checkoutStatus.textContent = "Your cart is empty.";
                checkoutStatus.style.color = "#ffb0c8";
                return;
            }

            const selectedMethod = checkoutForm.querySelector("input[name='payment-method']:checked")?.value || "credit-card";
            const methodLabel = selectedMethod === "cash-app" ? "Cash App" : selectedMethod === "venmo" ? "Venmo" : selectedMethod === "bank-transfer" ? "Bank transfer" : "Credit card";
            const orderData = new FormData(checkoutForm);
            const orderTotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
            const newOrder = {
                id: `order-${Date.now()}`,
                customerName: String(orderData.get('name') || 'Customer').trim(),
                email: String(orderData.get('email') || '').trim(),
                address: String(orderData.get('address') || '').trim(),
                paymentMethod: methodLabel,
                purchaseMethod: selectedMethod,
                cashAppTag: selectedMethod === 'cash-app' ? '$Bleedlightsanctum' : '',
                items: cart.map((item) => ({
                    name: item.name,
                    quantity: Number(item.quantity) || 1,
                    material: item.material || 'Classic',
                    price: Number(item.price) || 0
                })),
                total: orderTotal,
                status: 'new',
                createdAt: new Date().toISOString()
            };

            const orders = getOrders();
            orders.unshift(newOrder);
            saveOrders(orders.slice(0, 25));

            checkoutStatus.textContent = `Order placed — payment will be processed via ${methodLabel}.`;
            checkoutStatus.style.color = "#f5d6e4";
            localStorage.removeItem(cartStorageKey);
            checkoutForm.reset();
            renderCheckoutPage();
            updateCartUI();
            if (renderOwnerPanel) {
                renderOwnerPanel();
            }
            paymentDetails.forEach((detail) => {
                detail.hidden = detail.dataset.paymentDetail !== "credit-card";
            });
        });
    }

    if (document.body.dataset.page === 'product') {
        syncFromBackend();
        applyTheme(getTheme());
        renderProductPage();
        initialiseNav();
        initialiseOwnerControls();
        updateCartUI();
        return;
    }

    if (document.body.dataset.page === 'districts') {
        syncFromBackend();
        applyTheme(getTheme());
        renderDistrictPage();
        initialiseNav();
        initialiseOwnerControls();
        updateCartUI();
        return;
    }

    if (document.body.dataset.page === 'owner') {
        if (isOwnerLoggedIn()) {
            renderOwnerPanel();
        } else {
            const passwordAttempt = window.prompt("Enter owner password");
            if (passwordAttempt === getOwnerPassword()) {
                setOwnerLoggedIn(true);
                renderOwnerPanel();
            } else {
                alert("Access denied.");
                window.location.href = 'index.html';
            }
        }
    } else {
        syncFromBackend();
        syncOrdersFromBackend();
        applyTheme(getTheme());
        renderDistrictShowcase();
        renderCatalogGrid();
        renderCollectionsPage();
        renderShopGrid();
        renderCheckoutPage();
        updateCartUI();
        initialiseNav();
        initialiseLanding();
        initialiseContactForm();
        initialiseCheckoutForm();
        initialiseOwnerControls();

        if (isOwnerLoggedIn()) {
            renderOwnerPanel();
        }
    }
})();