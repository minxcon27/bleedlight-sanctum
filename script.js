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
    const businessEmail = "bleedlightsanctum@gmail.com";
    const cartStorageKey = 'bleedlight-cart';
    const orderStorageKey = 'bleedlight-orders';
    const ownerStorageKey = 'bleedlight-owner';
    const ownerFallbackPassword = 'BleedlightSanctum27';

    const districtMetalProfiles = [
        {
            title: 'Sunsteel Vein',
            blend: 'Brushed gold with molten amber edge.',
            gradient: 'linear-gradient(120deg, #7e5925 0%, #f0cb7a 26%, #fff1bb 46%, #b7843d 66%, #f2d085 84%, #68431d 100%)'
        },
        {
            title: 'Moonchrome Pulse',
            blend: 'Cold chrome highlights over smoked silver.',
            gradient: 'linear-gradient(120deg, #555a63 0%, #d3dae5 26%, #f8fbff 44%, #8e98a5 66%, #d9e0eb 84%, #474d57 100%)'
        },
        {
            title: 'Rosesteel Ember',
            blend: 'Rose alloy heat with gunmetal undertone.',
            gradient: 'linear-gradient(120deg, #5f3a39 0%, #d69f92 26%, #ffe0cd 44%, #9f6054 66%, #e4b19c 84%, #4a2b2a 100%)'
        },
        {
            title: 'Obsidian Alloy',
            blend: 'Blackened steel cuts with mirror sparks.',
            gradient: 'linear-gradient(120deg, #1d1f22 0%, #5f6368 25%, #d4d9de 46%, #4b5056 64%, #9ea4aa 84%, #15171a 100%)'
        }
    ];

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
            brandName: 'Bleedlight Sanctum'
        };
    }

    async function saveTheme(theme) {
        if (window.BleedlightData && window.BleedlightData.saveTheme) {
            return await window.BleedlightData.saveTheme(theme);
        }

        return { data: theme, persisted: true, live: false };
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

    async function saveMaterialsLibrary(entries) {
        if (window.BleedlightData && window.BleedlightData.saveMaterialsLibrary) {
            return await window.BleedlightData.saveMaterialsLibrary(entries);
        }

        localStorage.setItem('bleedlight-materials-library', JSON.stringify(entries));
        return { data: entries, persisted: true, live: false };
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

    async function saveTutorialVideos(entries) {
        if (window.BleedlightData && window.BleedlightData.saveTutorialVideos) {
            return await window.BleedlightData.saveTutorialVideos(entries);
        }

        localStorage.setItem('bleedlight-tutorial-videos', JSON.stringify(entries));
        return { data: entries, persisted: true, live: false };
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

    async function saveBusinessVideos(entries) {
        if (window.BleedlightData && window.BleedlightData.saveBusinessVideos) {
            return await window.BleedlightData.saveBusinessVideos(entries);
        }

        localStorage.setItem('bleedlight-business-videos', JSON.stringify(entries));
        return { data: entries, persisted: true, live: false };
    }

    function getMediaLibrary() {
        if (window.BleedlightData && window.BleedlightData.getMediaLibrary) {
            return window.BleedlightData.getMediaLibrary();
        }

        try {
            return JSON.parse(localStorage.getItem('bleedlight-media-library') || '[]');
        } catch (error) {
            return [];
        }
    }

    async function saveMediaLibrary(entries) {
        if (window.BleedlightData && window.BleedlightData.saveMediaLibrary) {
            return await window.BleedlightData.saveMediaLibrary(entries);
        }

        localStorage.setItem('bleedlight-media-library', JSON.stringify(entries));
        return { data: entries, persisted: true, live: false };
    }

    function getSiteSettings() {
        if (window.BleedlightData && window.BleedlightData.getSiteSettings) {
            return window.BleedlightData.getSiteSettings();
        }

        try {
            return JSON.parse(localStorage.getItem('bleedlight-site-settings') || '{}');
        } catch (error) {
            return {};
        }
    }

    async function saveSiteSettings(settings) {
        if (window.BleedlightData && window.BleedlightData.saveSiteSettings) {
            return await window.BleedlightData.saveSiteSettings(settings);
        }

        localStorage.setItem('bleedlight-site-settings', JSON.stringify(settings));
        return { data: settings, persisted: true, live: false };
    }

    function setOwnerSaveStatus(message, tone) {
        const statusElement = document.getElementById('owner-save-status');
        if (!statusElement) {
            return;
        }

        statusElement.textContent = message;
        statusElement.dataset.tone = tone || 'neutral';
    }

    function getMaxUploadBytes() {
        return 10 * 1024 * 1024;
    }

    function describeSaveOutcome(result, contextLabel) {
        const context = contextLabel || 'Changes';
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (result && result.live) {
            return {
                message: `${context} saved to live site at ${timestamp}.`,
                tone: 'success'
            };
        }

        if (result && result.persisted) {
            return {
                message: `${context} saved locally at ${timestamp}. Live sync unavailable right now.`,
                tone: 'warn'
            };
        }

        return {
            message: `${context} could not be saved. Please retry.`,
            tone: 'error'
        };
    }

    function reportSaveOutcome(result, contextLabel) {
        const status = describeSaveOutcome(result, contextLabel);
        setOwnerSaveStatus(status.message, status.tone);
    }

    async function refreshOwnerBackendStatus() {
        try {
            const response = await fetch('/api/health', { cache: 'no-store' });
            const connected = Boolean(response && response.ok);
            document.body.dataset.ownerBackendConnected = connected ? 'true' : 'false';
            setOwnerSaveStatus(
                connected ? 'Live backend connected. Saved changes sync to the live site.' : 'Local fallback mode. Changes are saved on this browser until backend sync is available.',
                connected ? 'success' : 'warn'
            );
        } catch (error) {
            document.body.dataset.ownerBackendConnected = 'false';
            setOwnerSaveStatus('Local fallback mode. Changes are saved on this browser until backend sync is available.', 'warn');
        }
    }

    function announceOwnerSave(contextLabel) {
        const connected = document.body.dataset.ownerBackendConnected === 'true';
        const context = contextLabel || 'Changes';
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setOwnerSaveStatus(
            connected
                ? `${context} saved to live site at ${timestamp}.`
                : `${context} saved locally at ${timestamp}. Live sync unavailable right now.`,
            connected ? 'success' : 'warn'
        );
    }

    function renderFeaturedSeasonalDrop(settings) {
        if (document.body.dataset.page !== 'home') {
            return;
        }

        const sanctum = document.getElementById('sanctum');
        if (!sanctum) {
            return;
        }

        const existing = document.getElementById('featured-seasonal-drop');
        if (existing) {
            existing.remove();
        }

        if (!settings.featuredSeasonalDropEnabled) {
            return;
        }

        const mediaUrl = String(settings.featuredSeasonalDropMediaUrl || '').trim();
        const mediaType = String(settings.featuredSeasonalDropMediaType || 'video').toLowerCase();
        const featuredItem = settings.featuredSeasonalDropProductId ? getProductById(settings.featuredSeasonalDropProductId) : null;
        const fallbackImage = settings.featuredSeasonalDropImage || getPrimaryImage(featuredItem) || 'assets/images/cherry-heart-hero.jpg';
        const ctaHref = String(settings.featuredSeasonalDropCtaHref || 'shop.html').trim() || 'shop.html';
        const ctaLabel = settings.featuredSeasonalDropCtaLabel || 'Shop the drop';

        const section = document.createElement('section');
        section.id = 'featured-seasonal-drop';
        section.className = 'featured-seasonal-drop';

        const mediaMarkup = mediaUrl
            ? (mediaType === 'audio'
                ? `<audio controls src="${escapeHtml(mediaUrl)}"></audio>`
                : (mediaType === 'youtube'
                    ? `<iframe src="${escapeHtml(getYouTubeEmbed(mediaUrl))}" title="Featured seasonal drop" allowfullscreen></iframe>`
                    : `<video controls playsinline src="${escapeHtml(mediaUrl)}"></video>`))
            : `<img src="${escapeHtml(fallbackImage)}" alt="Featured seasonal drop">`;

        section.innerHTML = `
            <div class="seasonal-drop-media">${mediaMarkup}</div>
            <div class="seasonal-drop-copy">
                <p class="seasonal-drop-kicker">Seasonal Drop</p>
                <h3>${escapeHtml(settings.featuredSeasonalDropTitle || 'Featured Seasonal Drop')}</h3>
                <p class="seasonal-drop-subtitle">${escapeHtml(settings.featuredSeasonalDropSubtitle || '')}</p>
                <p>${escapeHtml(settings.featuredSeasonalDropDescription || '')}</p>
                ${featuredItem ? `<p class="seasonal-drop-product">Featuring: ${escapeHtml(featuredItem.name)} · ${escapeHtml(formatPrice(featuredItem.price || 0))}</p>` : ''}
                <a class="primary-button-link" href="${escapeHtml(ctaHref)}">${escapeHtml(ctaLabel)}</a>
            </div>
        `;

        const districtsSection = document.getElementById('districts');
        if (districtsSection) {
            sanctum.insertBefore(section, districtsSection);
        } else {
            sanctum.appendChild(section);
        }
    }

    function applySiteSettings() {
        const settings = getSiteSettings();

        const subtitle = document.getElementById('subtitle');
        if (subtitle && settings.homeSubtitleText) {
            subtitle.textContent = settings.homeSubtitleText;
        }

        const sanctumIntro = document.querySelector('#sanctum > p');
        if (sanctumIntro && settings.homeIntroText) {
            sanctumIntro.textContent = settings.homeIntroText;
        }

        const marquee = document.querySelector('.home-marquee');
        if (marquee) {
            marquee.hidden = settings.showHomeMarquee === false;
        }

        const districtsSection = document.getElementById('districts');
        if (districtsSection) {
            districtsSection.hidden = settings.showDistrictsSection === false;
        }

        const collectionsSection = document.getElementById('collections');
        if (collectionsSection) {
            collectionsSection.hidden = settings.showCollectionsSection === false;
        }

        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.hidden = settings.showContactSection === false;
        }

        const navMeta = document.querySelector('.nav-meta span:first-child');
        if (navMeta && settings.homeAnnouncementEnabled !== false && settings.homeAnnouncementText) {
            navMeta.textContent = settings.homeAnnouncementText;
        }

        renderFeaturedSeasonalDrop(settings);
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
        root.style.setProperty('--control-border', rootTheme.controlBorder || '#e6c66e');
        root.style.setProperty('--focus-ring', rootTheme.focusRing || '#ffd98a');
        root.style.setProperty('--surface', rootTheme.surface || 'rgba(40, 17, 8, 0.63)');
        root.style.setProperty('--text', rootTheme.text || '#f9f2e8');
        root.style.setProperty('--heading-color', rootTheme.headingColor || '#f8deae');
        root.style.setProperty('--muted-text', rootTheme.mutedText || 'rgba(243, 226, 195, 0.82)');
        root.style.setProperty('--border-color', rootTheme.borderColor || 'rgba(255, 130, 160, 0.42)');
        root.style.setProperty('--panel-border-color', rootTheme.panelBorder || 'rgba(255, 172, 92, 0.36)');
        root.style.setProperty('--sparkle', rootTheme.sparkle || 'rgba(255, 221, 155, 0.95)');
        root.style.setProperty('--glow-blur', `${Math.max(8, Number(rootTheme.glowBlurPx) || 26)}px`);
        root.style.setProperty('--glow-intensity', String(Math.max(0.2, Number(rootTheme.glowIntensity) || 1)));
        root.style.setProperty('--ambient-sheen-opacity', String(Math.max(0, Math.min(1, Number(rootTheme.ambientSheenOpacity) || 0.45))));
        root.style.setProperty('--sparkle-density', String(Math.max(0, Math.min(2, Number(rootTheme.sparkleDensity) || 1))));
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

        const sparkleOpacity = Number(rootTheme.sparkleOpacity);
        const baseOpacity = Number.isFinite(sparkleOpacity) ? Math.max(0, Math.min(1, sparkleOpacity)) : 1;
        body.style.setProperty('--sparkle-opacity', rootTheme.showSparkles === false ? '0' : String(baseOpacity));
    }

    function escapeHtml(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function hashString(value) {
        const input = String(value || 'sanctum');
        let hash = 0;
        for (let index = 0; index < input.length; index += 1) {
            hash = ((hash << 5) - hash) + input.charCodeAt(index);
            hash |= 0;
        }
        return Math.abs(hash);
    }

    function getDistrictMetalProfile(district) {
        const profileIndex = hashString(district && (district.id || district.name)) % districtMetalProfiles.length;
        return districtMetalProfiles[profileIndex];
    }

    function getOwnerFallbackPassword() {
        const stored = window.BleedlightData && typeof window.BleedlightData.getOwnerPassword === 'function'
            ? String(window.BleedlightData.getOwnerPassword() || '').trim()
            : '';
        return stored || ownerFallbackPassword;
    }

    function attachMediaUploadHandlers() {
        document.querySelectorAll('input[data-upload-target]').forEach((input) => {
            input.onchange = function () {
                const file = this.files && this.files[0];
                if (!file) {
                    return;
                }

                if (file.size > getMaxUploadBytes()) {
                    alert('That file is too large to store in the current editor workflow. Please keep media under 10MB or host it externally and paste a URL.');
                    this.value = '';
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

        document.querySelectorAll('input[data-upload-field]').forEach((input) => {
            input.onchange = function () {
                const file = this.files && this.files[0];
                if (!file) {
                    return;
                }

                if (file.size > getMaxUploadBytes()) {
                    alert('That file is too large to store in the current editor workflow. Please keep media under 10MB or host it externally and paste a URL.');
                    this.value = '';
                    return;
                }

                const targetName = this.dataset.uploadField;
                const scope = this.closest('.owner-item') || this.closest('.owner-collection') || document.body;
                const target = scope.querySelector(`[data-video-field="${targetName}"]`) || scope.querySelector(`[data-business-video-field="${targetName}"]`) || scope.querySelector(`[data-theme-field="${targetName}"]`) || scope.querySelector(`[data-media-field="${targetName}"]`) || scope.querySelector(`[data-site-settings-field="${targetName}"]`);
                if (!target) {
                    return;
                }

                const useDataUrl = this.dataset.uploadMode === 'dataurl' || String(file.type || '').startsWith('video/') || String(file.type || '').startsWith('audio/');
                if (!useDataUrl) {
                    target.value = URL.createObjectURL(file);
                    return;
                }

                const reader = new FileReader();
                reader.onload = function () {
                    target.value = String(reader.result || '');
                };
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

        if (typeof fetch !== 'function' || !nextOrders.length) {
            return;
        }

        fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ order: nextOrders[0] })
        }).then(async (response) => {
            if (!response.ok) return;
            const payload = await response.json();
            if (!payload.order) return;

            const reconciled = getOrders();
            const localIndex = reconciled.findIndex((order) =>
                order.id === nextOrders[0].id || order.createdAt === nextOrders[0].createdAt
            );
            if (localIndex >= 0) reconciled.splice(localIndex, 1, payload.order);
            else reconciled.unshift(payload.order);
            localStorage.setItem(orderStorageKey, JSON.stringify(reconciled.slice(0, 25)));
        }).catch(() => {});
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

    async function saveCollections(collections) {
        if (window.BleedlightData && window.BleedlightData.saveCollections) {
            return await window.BleedlightData.saveCollections(collections);
        }

        return { data: collections, persisted: true, live: false };
    }

    async function saveDistricts(districts) {
        if (window.BleedlightData && window.BleedlightData.saveDistricts) {
            return await window.BleedlightData.saveDistricts(districts);
        }

        return { data: districts, persisted: true, live: false };
    }

    function getCatalog() {
        if (window.BleedlightData) {
            return window.BleedlightData.getCatalog();
        }

        return [];
    }

    async function saveCatalog(items) {
        if (window.BleedlightData) {
            return await window.BleedlightData.saveCatalog(items);
        }

        return { data: items, persisted: true, live: false };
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

    async function isOwnerLoggedIn() {
        try {
            const response = await fetch('/api/auth/status', { cache: 'no-store' });
            if (!response.ok) return sessionStorage.getItem(ownerStorageKey) === "true";
            const payload = await response.json();
            if (payload && payload.authenticated === true) {
                setOwnerLoggedIn(true);
                return true;
            }
            return sessionStorage.getItem(ownerStorageKey) === "true";
        } catch (error) {
            return sessionStorage.getItem(ownerStorageKey) === "true";
        }
    }

    async function loginOwner() {
        const passwordAttempt = window.prompt("Enter owner password");
        if (passwordAttempt === null) return false;
        const fallbackMatch = passwordAttempt === getOwnerFallbackPassword();

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: passwordAttempt })
            });
            if (!response.ok) {
                if (fallbackMatch) {
                    setOwnerLoggedIn(true);
                    return true;
                }
                alert(response.status === 503 ? "Owner access is not configured on the server." : "Access denied.");
                return false;
            }
            setOwnerLoggedIn(true);
            return true;
        } catch (error) {
            if (fallbackMatch) {
                setOwnerLoggedIn(true);
                return true;
            }
            alert("Owner authentication is unavailable.");
            return false;
        }
    }

    async function logoutOwner() {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
        } catch (error) {}
        setOwnerLoggedIn(false);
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
            return 'assets/images/cherry-heart-hero.jpg';
        }

        if (Array.isArray(itemOrCollection.images) && itemOrCollection.images.length) {
            return itemOrCollection.images[0];
        }

        if (Array.isArray(itemOrCollection.items) && itemOrCollection.items.length && itemOrCollection.items[0]) {
            return getPrimaryImage(itemOrCollection.items[0]);
        }

        return itemOrCollection.image || 'assets/images/cherry-heart-hero.jpg';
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
            const oneOfOneLabel = item.isOneOfOne ? '<span class="one-of-one-badge">1 of 1</span>' : '';
            const archiveLabel = isItemSoldOut(item)
                ? `<span class="archive-badge">${escapeHtml(item.archiveLabel || 'Sanctum Archive')}</span>`
                : '';
            const commissionAction = isItemSoldOut(item) && item.commissionEnabled !== false
                ? `<button type="button" class="secondary-button commission-request-button" data-commission-item="${escapeHtml(item.id)}">Request a similar commission</button>`
                : '';
            const itemImage = getPrimaryImage(item);
            return `
                <article class="collection-detail-item">
                    <div class="shop-image">
                        <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
                        ${archiveLabel}
                        ${oneOfOneLabel}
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
                    ${commissionAction}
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

        detail.querySelectorAll('.commission-request-button').forEach((button) => {
            button.addEventListener('click', function () {
                const item = getCatalog().find((entry) => String(entry.id) === String(button.dataset.commissionItem));
                startCommissionInquiry(item);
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
            const metalProfile = getDistrictMetalProfile(district);
            const features = Array.isArray(district.features) && district.features.length
                ? district.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')
                : '<li>Hand-finished details</li>';
            const sparkleColor = theme.sparkleColor || theme.sparkle || '#f5dca0';
            const sparkleOpacity = Number(theme.sparkleOpacity) > 0 ? Number(theme.sparkleOpacity) : 0.8;

            return `
                <article class="district-card ${district.highlighted ? 'is-featured' : ''}" style="border-top: 4px solid ${escapeHtml(accent)}; --district-sparkle-color: ${escapeHtml(sparkleColor)}; --district-sparkle-opacity: ${sparkleOpacity}; --district-metal:${escapeHtml(metalProfile.gradient)};">
                    <div class="district-card-image">
                        <img src="${escapeHtml(district.featuredImage || district.image || 'assets/images/cherry-heart-hero.jpg')}" alt="${escapeHtml(district.name)} district preview">
                    </div>
                    <div class="district-card-body">
                        <span class="district-tag" style="border-color: ${escapeHtml(accent)}; color: ${escapeHtml(accent)};">${escapeHtml(tag)}</span>
                        <p class="district-metal-chip">${escapeHtml(metalProfile.title)}</p>
                        <h4>${escapeHtml(district.name)}</h4>
                        <p class="district-tagline">${escapeHtml(district.tagline || 'A sanctuary of craft')}</p>
                        <p class="district-alloy-note">Alloy blend: ${escapeHtml(metalProfile.blend)}</p>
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
        const metalProfile = getDistrictMetalProfile(district);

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
            <div class="district-hero" style="--district-bg-start:${escapeHtml(theme.backgroundStart || '#0d1017')}; --district-bg-mid:${escapeHtml(theme.backgroundMid || '#1a1a2a')}; --district-bg-end:${escapeHtml(theme.backgroundEnd || '#43304f')}; --district-accent:${escapeHtml(theme.accent || district.accent || '#d7b6ff')}; --district-glow:${escapeHtml(theme.glow || '#a9d4ff')}; --district-sparkle-color:${escapeHtml(sparkleColor)}; --district-sparkle-opacity:${sparkleOpacity}; --district-metal:${escapeHtml(metalProfile.gradient)};">
                <div class="district-hero-overlay"></div>
                <div class="district-hero-content">
                    <p class="eyebrow">Bleedlight district</p>
                    <h1>${escapeHtml(district.name)}</h1>
                    <p class="district-intro">${escapeHtml(district.tagline || 'A sanctuary of craft')}</p>
                    <p class="district-metal-banner"><strong>${escapeHtml(metalProfile.title)}</strong><span>${escapeHtml(metalProfile.blend)}</span></p>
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
        const galleryImages = (Array.isArray(product.images) && product.images.length ? product.images : [product.image || 'assets/images/cherry-heart-hero.jpg']).slice(0, 5);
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
            const itemImage = getPrimaryImage(item);
            return `
                <article class="collection-card" data-id="${escapeHtml(item.id)}" data-product-id="${escapeHtml(item.id)}">
                    <div class="collection-image">
                        <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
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
                        const itemImage = getPrimaryImage(item);

                        return `
                            <article class="shop-card" data-product-id="${escapeHtml(item.id)}">
                                <div class="shop-image">
                                    <img src="${escapeHtml(itemImage)}" alt="${escapeHtml(item.name)} jewelry">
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
        const rawType = String(video && video.type ? video.type : '').toLowerCase();
        const inferredType = rawType || (url.includes('youtube') || url.includes('youtu.be') ? 'youtube' : 'video');
        const type = inferredType === 'audio' ? 'audio' : inferredType === 'youtube' ? 'youtube' : 'video';
        const embedUrl = type === 'youtube' ? getYouTubeEmbed(url) : url;
        const openLabel = type === 'audio' ? 'Open audio' : 'Open media';

        return `
            <article class="media-card video-card">
                <div class="video-frame">
                    ${type === 'youtube' && embedUrl
                        ? `<iframe src="${embedUrl}" title="${escapeHtml(video.title || 'Video')}" allowfullscreen></iframe>`
                        : (type === 'audio'
                            ? (url ? `<audio controls src="${escapeHtml(url)}" title="${escapeHtml(video.title || 'Audio clip')}"></audio>` : '<div class="media-placeholder">No audio source</div>')
                            : (url ? `<video controls src="${escapeHtml(url)}" title="${escapeHtml(video.title || 'Video')}"></video>` : '<div class="media-placeholder">No video link</div>'))}
                </div>
                <div class="media-card-body">
                    <h3>${escapeHtml(video.title || 'Untitled video')}</h3>
                    <p>${escapeHtml(video.description || 'No description provided.')}</p>
                    <a class="primary-button-link" href="${escapeHtml(url || '#')}" target="_blank" rel="noopener noreferrer">${openLabel}</a>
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

    function attachOwnerFieldInfo(panel) {
        const infoMap = {
            name: 'Sets the public name shown to customers.',
            id: 'Internal identifier used for links and saved records.',
            description: 'Short descriptive copy shown on storefront cards and detail views.',
            image: 'Primary image URL used as the card thumbnail.',
            price: 'Price in USD used in catalog, product, and checkout totals.',
            featuredImage: 'Hero image shown at the top of district pages.',
            tagline: 'Short district slogan displayed in cards and headers.',
            features: 'Feature bullets shown in district and collection displays.',
            accent: 'Main accent color used in tags and highlighted UI accents.',
            sparkleColor: 'District sparkle color used in district-specific lighting.',
            backgroundStart: 'Top gradient color for page backgrounds.',
            backgroundMid: 'Middle gradient color for page backgrounds.',
            backgroundEnd: 'Bottom gradient color for page backgrounds.',
            sparkleOpacity: 'Controls sparkle visibility intensity.',
            glow: 'Controls glow tint used in highlighted headings.',
            title: 'Visible title for media cards and tutorial entries.',
            url: 'YouTube link or uploaded media data URL used for playback.',
            type: 'Choose whether this entry is rendered as YouTube, video, or audio.',
            stock: 'Available quantity used for checkout material availability.',
            available: 'Toggles whether customers can select this entry.',
            brandName: 'Global storefront brand text shown in navigation and landing title.',
            motionSpeed: 'Adjusts animation speed for ambient motion effects.',
            glowBlurPx: 'Changes heading glow radius.',
            glowIntensity: 'Changes global glow strength.',
            ambientSheenOpacity: 'Changes opacity of moving light overlay.',
            sparkleDensity: 'Changes density of sparkle particle layers.',
            controlBorder: 'Color for input and control borders across the site.',
            focusRing: 'Keyboard focus outline color to preserve accessibility.',
            homeIntroText: 'Main intro sentence displayed under the Sanctum heading on the homepage.',
            homeSubtitleText: 'Landing subtitle shown before entering the Sanctum.',
            homeAnnouncementText: 'Small headline text shown in top navigation metadata.',
            featuredSeasonalDropEnabled: 'Turns the homepage seasonal drop section on or off.',
            featuredSeasonalDropTitle: 'Main title for the seasonal drop section.',
            featuredSeasonalDropSubtitle: 'Short supporting subtitle for the seasonal drop feature.',
            featuredSeasonalDropDescription: 'Longer copy for seasonal drop context and storytelling.',
            featuredSeasonalDropCtaLabel: 'Button label for the seasonal drop call-to-action.',
            featuredSeasonalDropCtaHref: 'Destination link for seasonal drop button.',
            featuredSeasonalDropMediaUrl: 'Media URL used in the seasonal drop module.',
            featuredSeasonalDropMediaType: 'Controls whether seasonal drop media renders as video, audio, or YouTube.',
            featuredSeasonalDropProductId: 'Optional product highlighted in the seasonal drop block.',
            showHomeMarquee: 'Toggles the home marquee strip visibility.',
            showDistrictsSection: 'Turns the homepage districts section on or off.',
            showCollectionsSection: 'Turns the homepage collections section on or off.',
            showContactSection: 'Turns the homepage contact section on or off.',
            password: 'New owner password used for owner login.',
            confirm: 'Repeat password to avoid typos before saving.'
        };

        panel.querySelectorAll('label').forEach((label) => {
            const control = label.querySelector('input, textarea, select');
            if (!control || label.querySelector('.owner-info-button')) {
                return;
            }

            const key = control.dataset.themeField || control.dataset.collectionField || control.dataset.productField || control.dataset.itemField || control.dataset.districtField || control.dataset.videoField || control.dataset.businessVideoField || control.dataset.materialField || control.dataset.mediaField || control.dataset.siteSettingsField || control.dataset.ownerPasswordField;
            const labelName = (label.childNodes[0] && label.childNodes[0].textContent ? label.childNodes[0].textContent : '').trim();
            const helpText = infoMap[key || ''] || (labelName ? `Updates the setting for ${labelName.toLowerCase()}.` : 'Updates this setting.');

            const infoId = `owner-help-${Math.random().toString(36).slice(2, 9)}`;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'owner-info-button';
            button.setAttribute('aria-expanded', 'false');
            button.setAttribute('aria-controls', infoId);
            button.textContent = 'i';

            const help = document.createElement('small');
            help.id = infoId;
            help.className = 'owner-field-help';
            help.hidden = true;
            help.textContent = helpText;

            button.addEventListener('click', () => {
                const expanded = button.getAttribute('aria-expanded') === 'true';
                button.setAttribute('aria-expanded', String(!expanded));
                help.hidden = expanded;
            });

            label.appendChild(button);
            label.appendChild(help);
        });
    }

    function renderOwnerPanel() {
        const panel = document.getElementById("owner-panel") || document.createElement("div");
        const isOwnerPage = document.body.dataset.page === 'owner';
        if (!document.getElementById("owner-panel")) {
            panel.id = "owner-panel";
            panel.className = "owner-panel";
            const ownerShell = isOwnerPage ? document.querySelector('.owner-page-shell') : null;
            (ownerShell || document.body).appendChild(panel);
        }

        panel.classList.toggle('owner-page-mode', isOwnerPage);

        const collections = getCollections();
        const districts = getDistricts();
        const theme = getTheme();
        const orders = getOrders();
        const materials = getMaterialsLibrary();
        const tutorials = getTutorialVideos();
        const businessVideos = getBusinessVideos();
        const mediaLibrary = getMediaLibrary();
        const siteSettings = getSiteSettings();

        const salesSummary = orders.reduce((summary, order) => {
            const total = Number(order && order.total) || 0;
            const status = String(order && order.status ? order.status : 'new');
            summary.orders += 1;
            summary.revenue += total;
            if (status === 'paid') summary.paid += 1;
            if (status === 'fulfilled') summary.fulfilled += 1;
            if (status === 'new') summary.pending += 1;
            if (status === 'paid' || status === 'fulfilled') summary.collected += total;
            return summary;
        }, { orders: 0, revenue: 0, collected: 0, pending: 0, paid: 0, fulfilled: 0 });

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

        const mediaOptionsMarkup = mediaLibrary.length
            ? mediaLibrary.map((entry) => `<option value="${escapeHtml(entry.id)}">${escapeHtml(entry.title || entry.id)}</option>`).join('')
            : '';

        panel.innerHTML = `
            <div class="owner-header owner-header-stack">
                <h3>Owner Tools</h3>
                <p id="owner-save-status" class="owner-save-status" role="status" aria-live="polite">Checking save connection...</p>
            </div>

            <nav class="owner-tab-nav" aria-label="Owner tools navigation">
                <button type="button" class="owner-tab-button is-active" data-owner-tab="collections">Collections</button>
                <button type="button" class="owner-tab-button" data-owner-tab="products">Products</button>
                <button type="button" class="owner-tab-button" data-owner-tab="districts">Districts</button>
                <button type="button" class="owner-tab-button" data-owner-tab="orders">Orders</button>
                <button type="button" class="owner-tab-button" data-owner-tab="sales">Sales</button>
                <button type="button" class="owner-tab-button" data-owner-tab="theme">Theme</button>
                <button type="button" class="owner-tab-button" data-owner-tab="materials">Materials</button>
                <button type="button" class="owner-tab-button" data-owner-tab="site">Site</button>
                <button type="button" class="owner-tab-button" data-owner-tab="access">Access</button>
            </nav>

            <div class="owner-layout">
                <div class="owner-section owner-tab-panel is-active" data-owner-panel="collections">
                    <h4>Collections</h4>
                    <div class="owner-list">
                        ${collections.map((collection) => `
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
                                <p class="owner-meta-note">Products in this collection: ${Array.isArray(collection.items) ? collection.items.length : 0}</p>
                                <div class="owner-actions compact">
                                    <button type="button" class="secondary-button" data-action="remove-collection" data-collection-id="${escapeHtml(collection.id)}">Remove collection</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="owner-actions">
                        <button type="button" class="secondary-button" data-action="add-collection">Add collection</button>
                        <button type="button" data-action="save-collections">Save collections</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="products">
                    <h4>Products</h4>
                    <div class="owner-list">
                        ${collections.map((collection) => `
                            <div class="owner-collection" data-product-collection-group="${escapeHtml(collection.id)}">
                                <h5>${escapeHtml(collection.name)}</h5>
                                ${(Array.isArray(collection.items) ? collection.items : []).map((item) => `
                                    <div class="owner-item" data-product-collection-id="${escapeHtml(collection.id)}" data-product-id="${escapeHtml(item.id)}">
                                        <div class="owner-row">
                                            <label>
                                                Product name
                                                <input data-product-field="name" value="${escapeHtml(item.name)}" type="text">
                                            </label>
                                            <label>
                                                Product ID
                                                <input data-product-field="id" value="${escapeHtml(item.id)}" type="text">
                                            </label>
                                            <label>
                                                Price
                                                <input data-product-field="price" value="${escapeHtml(item.price)}" type="number" min="0" step="1">
                                            </label>
                                        </div>
                                        <label>
                                            Image URL
                                            <input data-product-field="image" value="${escapeHtml(item.image)}" type="text">
                                        </label>
                                        <label class="upload-label">
                                            Upload product image
                                            <input type="file" accept="image/*" capture="environment" data-upload-target="image">
                                        </label>
                                        <label>
                                            Description
                                            <textarea data-product-field="description">${escapeHtml(item.description)}</textarea>
                                        </label>
                                        <div class="material-editor">
                                            <div class="material-list-editor">
                                                ${(Array.isArray(item.materials) && item.materials.length ? item.materials : [{ name: 'Classic', available: true, stock: 999 }]).map((material, materialIndex) => materialEditorRow(material, materialIndex)).join('')}
                                            </div>
                                            <button type="button" class="secondary-button small-button" data-action="add-material-to-item">Add material</button>
                                        </div>
                                        <div class="owner-actions compact">
                                            <button type="button" class="secondary-button small-button" data-action="remove-item" data-collection-id="${escapeHtml(collection.id)}" data-item-id="${escapeHtml(item.id)}">Remove product</button>
                                        </div>
                                    </div>
                                `).join('') || '<p class="empty-state">No products in this collection yet.</p>'}
                                <div class="owner-actions compact">
                                    <button type="button" class="secondary-button" data-action="add-item-to-collection" data-collection-id="${escapeHtml(collection.id)}">Add product to ${escapeHtml(collection.name)}</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="owner-actions">
                        <button type="button" data-action="save-products">Save products</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="districts">
                    <h4>District storefronts</h4>
                    <div class="owner-list">
                        ${districts.map((district, index) => `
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
                                <div class="owner-actions compact">
                                    <button type="button" class="secondary-button small-button" data-action="remove-district" data-district-id="${escapeHtml(district.id)}">Remove district</button>
                                </div>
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
                                    <span>${escapeHtml(order.fulfillmentMethod || 'Shipping')}</span>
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

                <div class="owner-section owner-tab-panel" data-owner-panel="sales">
                    <h4>Sales controls</h4>
                    <div class="owner-order-meta">
                        <span>Total orders: ${salesSummary.orders}</span>
                        <span>Gross: ${escapeHtml(formatPrice(salesSummary.revenue))}</span>
                        <span>Collected: ${escapeHtml(formatPrice(salesSummary.collected))}</span>
                        <span>Pending: ${salesSummary.pending}</span>
                        <span>Paid: ${salesSummary.paid}</span>
                        <span>Fulfilled: ${salesSummary.fulfilled}</span>
                    </div>
                    <div class="owner-actions compact">
                        <button type="button" class="secondary-button" data-action="mark-all-paid">Mark all new as paid</button>
                        <button type="button" class="secondary-button" data-action="export-orders">Export order JSON</button>
                        <button type="button" data-action="clear-orders">Clear all orders</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="theme">
                    <h4>Brand Theme</h4>
                    <div class="theme-grid">
                        <label>
                            Background start (top of site gradient)
                            <input type="color" data-theme-field="backgroundStart" value="${escapeHtml(theme.backgroundStart || '#1d0805')}">
                        </label>
                        <label>
                            Background mid (center of site gradient)
                            <input type="color" data-theme-field="backgroundMid" value="${escapeHtml(theme.backgroundMid || '#4a180f')}">
                        </label>
                        <label>
                            Background end (bottom of site gradient)
                            <input type="color" data-theme-field="backgroundEnd" value="${escapeHtml(theme.backgroundEnd || '#7a3f17')}">
                        </label>
                        <label>
                            Accent (buttons and tags)
                            <input type="color" data-theme-field="accent" value="${escapeHtml(theme.accent || '#d9a63a')}">
                        </label>
                        <label>
                            Accent strong (metal highlights)
                            <input type="color" data-theme-field="accentStrong" value="${escapeHtml(theme.accentStrong || '#f4d78a')}">
                        </label>
                        <label>
                            Glow color (hero glow)
                            <input type="color" data-theme-field="glow" value="${escapeHtml(theme.glow || '#ffc966')}">
                        </label>
                        <label>
                            Sparkle color (ambient particles)
                            <input type="color" data-theme-field="sparkle" value="${escapeHtml(theme.sparkle || '#ffc966')}">
                        </label>
                        <label>
                            Control border (inputs and chips)
                            <input type="color" data-theme-field="controlBorder" value="${escapeHtml(theme.controlBorder || '#e6c66e')}">
                        </label>
                        <label>
                            Focus ring (keyboard focus)
                            <input type="color" data-theme-field="focusRing" value="${escapeHtml(theme.focusRing || '#ffd98a')}">
                        </label>
                        <label>
                            Body text (paragraphs)
                            <input type="color" data-theme-field="text" value="${escapeHtml(theme.text || '#f9f2e8')}">
                        </label>
                        <label>
                            Heading text (titles)
                            <input type="color" data-theme-field="headingColor" value="${escapeHtml(theme.headingColor || '#f8deae')}">
                        </label>
                        <label>
                            Muted text (supporting copy)
                            <input type="color" data-theme-field="mutedText" value="${escapeHtml(theme.mutedText || 'rgba(243, 226, 195, 0.82)')}">
                        </label>
                        <label>
                            Border tone (cards and dividers)
                            <input type="color" data-theme-field="borderColor" value="${escapeHtml(theme.borderColor || 'rgba(255, 130, 160, 0.42)')}">
                        </label>
                        <label>
                            Panel border (shell panels)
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
                        <label class="full-width">
                            Glow blur (hero title glow radius)
                            <input type="range" min="8" max="80" step="1" data-theme-field="glowBlurPx" value="${Number(theme.glowBlurPx || 26)}">
                        </label>
                        <label class="full-width">
                            Glow intensity (global glow power)
                            <input type="range" min="0.2" max="2" step="0.1" data-theme-field="glowIntensity" value="${Number(theme.glowIntensity || 1).toFixed(1)}">
                        </label>
                        <label class="full-width">
                            Ambient sheen opacity (moving light overlay)
                            <input type="range" min="0" max="1" step="0.05" data-theme-field="ambientSheenOpacity" value="${Number(theme.ambientSheenOpacity || 0.45).toFixed(2)}">
                        </label>
                        <label class="full-width">
                            Sparkle density (particle layer strength)
                            <input type="range" min="0" max="2" step="0.1" data-theme-field="sparkleDensity" value="${Number(theme.sparkleDensity || 1).toFixed(1)}">
                        </label>
                        <label class="checkbox-row full-width">
                            <input type="checkbox" data-theme-field="showSparkles" ${theme.showSparkles === false ? '' : 'checked'}>
                            Show sparkle effect
                        </label>
                        <label class="full-width">
                            Sparkle opacity
                            <input type="range" min="0" max="1" step="0.05" data-theme-field="sparkleOpacity" value="${Number(theme.sparkleOpacity ?? 1).toFixed(2)}">
                        </label>
                    </div>
                    <div class="owner-actions">
                        <button type="button" data-action="save-theme">Save theme</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="materials">
                    <h4>Materials & media</h4>
                    <div class="owner-list">
                        <h4>Reusable media library</h4>
                        ${mediaLibrary.map((entry, index) => `
                            <div class="owner-item" data-media-index="${index}">
                                <div class="owner-row owner-inline-actions">
                                    <label class="full-width">
                                        Library title
                                        <input type="text" data-media-field="title" value="${escapeHtml(entry.title || '')}">
                                    </label>
                                    <button type="button" class="secondary-button small-button" data-action="remove-media-library-item" data-media-index="${index}">Remove</button>
                                </div>
                                <label>
                                    Media type
                                    <select data-media-field="type">
                                        <option value="youtube" ${String(entry.type || 'video') === 'youtube' ? 'selected' : ''}>YouTube link</option>
                                        <option value="video" ${String(entry.type || 'video') === 'video' ? 'selected' : ''}>Video clip</option>
                                        <option value="audio" ${String(entry.type || 'video') === 'audio' ? 'selected' : ''}>Audio clip</option>
                                    </select>
                                </label>
                                <label>
                                    Media URL
                                    <input type="text" data-media-field="url" value="${escapeHtml(entry.url || '')}">
                                </label>
                                <label class="upload-label">
                                    Upload media from phone
                                    <input type="file" accept="video/*,audio/*" capture="environment" data-upload-field="url" data-upload-mode="dataurl">
                                </label>
                                <label>
                                    Description
                                    <textarea data-media-field="description">${escapeHtml(entry.description || '')}</textarea>
                                </label>
                            </div>
                        `).join('') || '<p class="empty-state">No reusable media in library yet.</p>'}
                        <div class="owner-actions compact">
                            <button type="button" class="secondary-button" data-action="add-media-library-item">Add media library item</button>
                            <button type="button" data-action="save-media-library">Save media library</button>
                        </div>
                    </div>

                    <div class="owner-list">
                        ${materials.map((material, index) => `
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
                        ${tutorials.map((video, index) => `
                            <div class="owner-item" data-tutorial-index="${index}">
                                <label>
                                    Use media library item
                                    <select data-video-field="mediaLibraryId">
                                        <option value="">None (manual URL)</option>
                                        ${mediaOptionsMarkup.replace(`value="${escapeHtml(video.mediaLibraryId || '')}"`, `value="${escapeHtml(video.mediaLibraryId || '')}" selected`)}
                                    </select>
                                </label>
                                <div class="owner-row owner-inline-actions">
                                    <label>
                                        Media type
                                        <select data-video-field="type">
                                            <option value="youtube" ${String(video.type || 'youtube') === 'youtube' ? 'selected' : ''}>YouTube link</option>
                                            <option value="video" ${String(video.type || 'youtube') === 'video' ? 'selected' : ''}>Video clip</option>
                                            <option value="audio" ${String(video.type || 'youtube') === 'audio' ? 'selected' : ''}>Audio clip</option>
                                        </select>
                                    </label>
                                    <button type="button" class="secondary-button small-button" data-action="remove-tutorial-video" data-tutorial-index="${index}">Remove</button>
                                </div>
                                <label>
                                    Title
                                    <input type="text" data-video-field="title" value="${escapeHtml(video.title || '')}">
                                </label>
                                <label>
                                    Media URL
                                    <input type="text" data-video-field="url" value="${escapeHtml(video.url || '')}">
                                </label>
                                <label class="upload-label">
                                    Upload video or audio from phone
                                    <input type="file" accept="video/*,audio/*" capture="environment" data-upload-field="url" data-upload-mode="dataurl">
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
                        ${businessVideos.map((video, index) => `
                            <div class="owner-item" data-business-index="${index}">
                                <label>
                                    Use media library item
                                    <select data-business-video-field="mediaLibraryId">
                                        <option value="">None (manual URL)</option>
                                        ${mediaOptionsMarkup.replace(`value="${escapeHtml(video.mediaLibraryId || '')}"`, `value="${escapeHtml(video.mediaLibraryId || '')}" selected`)}
                                    </select>
                                </label>
                                <div class="owner-row owner-inline-actions">
                                    <label>
                                        Media type
                                        <select data-business-video-field="type">
                                            <option value="youtube" ${String(video.type || 'youtube') === 'youtube' ? 'selected' : ''}>YouTube link</option>
                                            <option value="video" ${String(video.type || 'youtube') === 'video' ? 'selected' : ''}>Video clip</option>
                                            <option value="audio" ${String(video.type || 'youtube') === 'audio' ? 'selected' : ''}>Audio clip</option>
                                        </select>
                                    </label>
                                    <button type="button" class="secondary-button small-button" data-action="remove-business-video" data-business-index="${index}">Remove</button>
                                </div>
                                <label>
                                    Title
                                    <input type="text" data-business-video-field="title" value="${escapeHtml(video.title || '')}">
                                </label>
                                <label>
                                    Media URL
                                    <input type="text" data-business-video-field="url" value="${escapeHtml(video.url || '')}">
                                </label>
                                <label class="upload-label">
                                    Upload video or audio from phone
                                    <input type="file" accept="video/*,audio/*" capture="environment" data-upload-field="url" data-upload-mode="dataurl">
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

                <div class="owner-section owner-tab-panel" data-owner-panel="site">
                    <h4>Site controls</h4>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="featuredSeasonalDropEnabled" ${siteSettings.featuredSeasonalDropEnabled ? 'checked' : ''}>
                        Show featured seasonal drop
                    </label>
                    <label>
                        Seasonal drop title
                        <input type="text" data-site-settings-field="featuredSeasonalDropTitle" value="${escapeHtml(siteSettings.featuredSeasonalDropTitle || '')}">
                    </label>
                    <label>
                        Seasonal drop subtitle
                        <input type="text" data-site-settings-field="featuredSeasonalDropSubtitle" value="${escapeHtml(siteSettings.featuredSeasonalDropSubtitle || '')}">
                    </label>
                    <label>
                        Seasonal drop description
                        <textarea data-site-settings-field="featuredSeasonalDropDescription">${escapeHtml(siteSettings.featuredSeasonalDropDescription || '')}</textarea>
                    </label>
                    <label>
                        Seasonal drop CTA label
                        <input type="text" data-site-settings-field="featuredSeasonalDropCtaLabel" value="${escapeHtml(siteSettings.featuredSeasonalDropCtaLabel || '')}">
                    </label>
                    <label>
                        Seasonal drop CTA link
                        <input type="text" data-site-settings-field="featuredSeasonalDropCtaHref" value="${escapeHtml(siteSettings.featuredSeasonalDropCtaHref || 'shop.html')}">
                    </label>
                    <label>
                        Seasonal drop media type
                        <select data-site-settings-field="featuredSeasonalDropMediaType">
                            <option value="video" ${String(siteSettings.featuredSeasonalDropMediaType || 'video') === 'video' ? 'selected' : ''}>Video clip</option>
                            <option value="audio" ${String(siteSettings.featuredSeasonalDropMediaType || 'video') === 'audio' ? 'selected' : ''}>Audio clip</option>
                            <option value="youtube" ${String(siteSettings.featuredSeasonalDropMediaType || 'video') === 'youtube' ? 'selected' : ''}>YouTube link</option>
                        </select>
                    </label>
                    <label>
                        Seasonal drop media URL
                        <input type="text" data-site-settings-field="featuredSeasonalDropMediaUrl" value="${escapeHtml(siteSettings.featuredSeasonalDropMediaUrl || '')}">
                    </label>
                    <label class="upload-label">
                        Upload seasonal media from phone
                        <input type="file" accept="video/*,audio/*,image/*" capture="environment" data-upload-field="featuredSeasonalDropMediaUrl" data-upload-mode="dataurl">
                    </label>
                    <label>
                        Seasonal fallback image URL
                        <input type="text" data-site-settings-field="featuredSeasonalDropImage" value="${escapeHtml(siteSettings.featuredSeasonalDropImage || '')}">
                    </label>
                    <label>
                        Featured product
                        <select data-site-settings-field="featuredSeasonalDropProductId">
                            <option value="">None selected</option>
                            ${getCatalog().map((item) => `<option value="${escapeHtml(item.id)}" ${String(siteSettings.featuredSeasonalDropProductId || '') === String(item.id) ? 'selected' : ''}>${escapeHtml(item.name)}</option>`).join('')}
                        </select>
                    </label>
                    <label>
                        Home subtitle text
                        <input type="text" data-site-settings-field="homeSubtitleText" value="${escapeHtml(siteSettings.homeSubtitleText || '')}">
                    </label>
                    <label>
                        Home intro text
                        <input type="text" data-site-settings-field="homeIntroText" value="${escapeHtml(siteSettings.homeIntroText || '')}">
                    </label>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="homeAnnouncementEnabled" ${siteSettings.homeAnnouncementEnabled !== false ? 'checked' : ''}>
                        Enable home announcement text
                    </label>
                    <label>
                        Home announcement text
                        <input type="text" data-site-settings-field="homeAnnouncementText" value="${escapeHtml(siteSettings.homeAnnouncementText || '')}">
                    </label>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="showHomeMarquee" ${siteSettings.showHomeMarquee !== false ? 'checked' : ''}>
                        Show top marquee
                    </label>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="showDistrictsSection" ${siteSettings.showDistrictsSection !== false ? 'checked' : ''}>
                        Show districts section
                    </label>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="showCollectionsSection" ${siteSettings.showCollectionsSection !== false ? 'checked' : ''}>
                        Show collections section
                    </label>
                    <label class="checkbox-row">
                        <input type="checkbox" data-site-settings-field="showContactSection" ${siteSettings.showContactSection !== false ? 'checked' : ''}>
                        Show contact section
                    </label>
                    <div class="owner-actions">
                        <button type="button" data-action="save-site-settings">Save site controls</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="access">
                    <h4>Owner access</h4>
                    <p class="security-note">Change owner password for both panel fallback auth and server auth where supported.</p>
                    <label>
                        New owner password
                        <input type="password" data-owner-password-field="password" autocomplete="new-password" placeholder="Set a strong password">
                    </label>
                    <label>
                        Confirm owner password
                        <input type="password" data-owner-password-field="confirm" autocomplete="new-password" placeholder="Repeat password">
                    </label>
                    <div class="owner-actions">
                        <button type="button" class="secondary-button" data-action="save-owner-password">Save password</button>
                        <button type="button" data-action="logout-owner">Lock owner tools</button>
                    </div>
                </div>
            </div>
        `;

        refreshOwnerBackendStatus();

        panel.querySelectorAll("[data-order-status]").forEach((select) => {
            select.addEventListener("change", async function () {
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
                const selectedOrder = nextOrders.find((order) => String(order.id) === String(orderId));
                localStorage.setItem(orderStorageKey, JSON.stringify(nextOrders));
                let live = false;
                try {
                    const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: selectedOrder?.status || 'new' })
                    });
                    if (response.ok) {
                        const payload = await response.json();
                        if (Array.isArray(payload.orders)) localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
                        live = true;
                    }
                } catch (error) {}

                reportSaveOutcome({ persisted: true, live }, 'Order status');
                renderOwnerPanel();
            });
        });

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
        attachOwnerFieldInfo(panel);

        panel.querySelectorAll("button[data-action]").forEach((button) => {
            button.addEventListener("click", async function (event) {
                const target = event.currentTarget;
                const action = target.dataset.action;

                if (action === "delete-order") {
                    const orderId = target.dataset.orderId;
                    const nextOrders = getOrders().filter((order) => String(order.id) !== String(orderId));
                    localStorage.setItem(orderStorageKey, JSON.stringify(nextOrders));
                    let live = false;
                    try {
                        const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, { method: 'DELETE' });
                        if (response.ok) {
                            const payload = await response.json();
                            if (Array.isArray(payload.orders)) localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
                            live = true;
                        }
                    } catch (error) {}
                    reportSaveOutcome({ persisted: true, live }, 'Order delete');
                    renderOwnerPanel();
                    return;
                }

                if (action === "clear-orders") {
                    localStorage.setItem(orderStorageKey, JSON.stringify([]));
                    let live = false;
                    try {
                        const response = await fetch('/api/orders', {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ orders: [] })
                        });
                        if (response.ok) {
                            const payload = await response.json();
                            if (payload && Array.isArray(payload.orders)) {
                                localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
                            }
                            live = true;
                        }
                    } catch (error) {}
                    reportSaveOutcome({ persisted: true, live }, 'Orders reset');
                    renderOwnerPanel();
                    return;
                }

                if (action === "mark-all-paid") {
                    const nextOrders = getOrders().map((order) => {
                        if (String(order.status || 'new') !== 'new') {
                            return order;
                        }
                        return { ...order, status: 'paid' };
                    });
                    localStorage.setItem(orderStorageKey, JSON.stringify(nextOrders));
                    let live = false;
                    try {
                        const response = await fetch('/api/orders', {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ orders: nextOrders })
                        });
                        if (response.ok) {
                            const payload = await response.json();
                            if (payload && Array.isArray(payload.orders)) {
                                localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
                            }
                            live = true;
                        }
                    } catch (error) {}
                    reportSaveOutcome({ persisted: true, live }, 'Order statuses');
                    renderOwnerPanel();
                    return;
                }

                if (action === "export-orders") {
                    const payload = JSON.stringify(getOrders(), null, 2);
                    const blob = new Blob([payload], { type: 'application/json' });
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(blob);
                    link.download = `bleedlight-orders-${Date.now()}.json`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(link.href);
                    return;
                }

                if (action === "remove-district") {
                    const districtId = String(target.dataset.districtId || '');
                    const nextDistricts = getDistricts().filter((district) => String(district.id) !== districtId);
                    const result = await saveDistricts(nextDistricts);
                    reportSaveOutcome(result, 'Districts');
                    renderOwnerPanel();
                    renderDistrictShowcase();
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
                        featuredImage: 'assets/images/cherry-heart-hero.jpg',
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
                    const result = await saveDistricts(nextDistricts);
                    reportSaveOutcome(result, 'Districts');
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
                            featuredImage: String(district.featuredImage || 'assets/images/cherry-heart-hero.jpg').trim(),
                            accent: String(district.accent || '#d9a63a').trim(),
                            theme,
                            features: features.length ? features : ['Hand-finished details'],
                            highlighted: Boolean(district.highlighted),
                            active: Boolean(district.active)
                        };
                    });

                    const result = await saveDistricts(nextDistricts);
                    reportSaveOutcome(result, 'Districts');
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
                            image: 'assets/images/cherry-heart-hero.jpg',
                            description: 'Describe this item.',
                            price: 0,
                            materials: [{ name: 'Classic', available: true, stock: 999 }]
                        }]
                    });
                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Collections');
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
                    return;
                }

                if (action === "remove-collection") {
                    const collectionId = String(target.dataset.collectionId || '');
                    const nextCollections = getCollections().filter((collection) => String(collection.id) !== collectionId);
                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Collections');
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
                    return;
                }

                if (action === "remove-item") {
                    const collectionId = String(target.dataset.collectionId || '');
                    const itemId = String(target.dataset.itemId || '');
                    const nextCollections = getCollections().map((collection) => {
                        if (String(collection.id) !== collectionId) {
                            return collection;
                        }
                        const nextItems = Array.isArray(collection.items)
                            ? collection.items.filter((item) => String(item.id) !== itemId)
                            : [];
                        return { ...collection, items: nextItems };
                    });
                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Products');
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
                        image: 'assets/images/cherry-heart-hero.jpg',
                        description: 'Edit this description.',
                        price: 0,
                        materials: [{ name: 'Classic', available: true, stock: 999 }]
                    });
                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Products');
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
                    return;
                }

                if (action === "save-products") {
                    const nextCollections = getCollections().map((collection) => ({ ...collection, items: [] }));
                    const collectionLookup = new Map(nextCollections.map((collection) => [String(collection.id), collection]));

                    Array.from(panel.querySelectorAll('.owner-item[data-product-collection-id]')).forEach((itemRow) => {
                        const collectionId = String(itemRow.dataset.productCollectionId || '');
                        const match = collectionLookup.get(collectionId);
                        if (!match) {
                            return;
                        }

                        const values = {};
                        itemRow.querySelectorAll('[data-product-field]').forEach((field) => {
                            values[field.dataset.productField] = field.type === 'checkbox' ? field.checked : field.value;
                        });

                        const materialsList = Array.from(itemRow.querySelectorAll('.material-row')).map((materialRow) => {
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

                        match.items.push({
                            id: String(values.id || values.name || `item-${Date.now()}`).trim(),
                            name: String(values.name || 'Untitled piece').trim(),
                            image: String(values.image || 'assets/images/cherry-heart-hero.jpg').trim(),
                            description: String(values.description || 'A handcrafted piece for the Sanctum.').trim(),
                            price: Number(values.price) || 0,
                            materials: normaliseMaterialList(materialsList.length ? materialsList : [{ name: 'Classic', available: true, stock: 999 }])
                        });
                    });

                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Products');
                    renderCatalogGrid();
                    renderShopGrid();
                    renderOwnerPanel();
                    alert('Products saved.');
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
                    const nextCollections = Array.from(panel.querySelectorAll('.owner-collection[data-collection-id]')).map((collectionRow) => {
                        const collection = {};
                        const collectionId = String(collectionRow.dataset.collectionId || '');
                        const existing = getCollectionById(collectionId);
                        collectionRow.querySelectorAll('[data-collection-field]').forEach((field) => {
                            collection[field.dataset.collectionField] = field.value;
                        });

                        return {
                            id: String(collection.id || collection.name || 'collection-' + Date.now()).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                            name: collection.name || 'New collection',
                            description: collection.description || 'Describe your next collection.',
                            items: Array.isArray(existing && existing.items) ? existing.items : []
                        };
                    });

                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Collections');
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
                        if (['motionSpeed', 'sparkleOpacity', 'glowBlurPx', 'glowIntensity', 'ambientSheenOpacity', 'sparkleDensity'].includes(key)) {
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

                    const savedTheme = await saveTheme(nextTheme);
                    applyTheme(savedTheme && savedTheme.data ? savedTheme.data : nextTheme);
                    reportSaveOutcome(savedTheme, 'Theme');
                    alert('Theme updated.');
                    return;
                }

                if (action === "add-media-library-item") {
                    const nextLibrary = getMediaLibrary();
                    nextLibrary.push({ id: `media-${Date.now()}`, title: 'New media', description: '', type: 'video', url: '' });
                    const result = await saveMediaLibrary(nextLibrary);
                    reportSaveOutcome(result, 'Media library');
                    renderOwnerPanel();
                    return;
                }

                if (action === "remove-media-library-item") {
                    const index = Number(target.dataset.mediaIndex);
                    if (!Number.isInteger(index)) {
                        return;
                    }
                    const nextLibrary = getMediaLibrary().filter((_, mediaIndex) => mediaIndex !== index);
                    const result = await saveMediaLibrary(nextLibrary);
                    reportSaveOutcome(result, 'Media library');
                    renderOwnerPanel();
                    return;
                }

                if (action === "save-media-library") {
                    const nextLibrary = Array.from(panel.querySelectorAll('.owner-item[data-media-index]')).map((item, index) => {
                        const entry = {};
                        item.querySelectorAll('[data-media-field]').forEach((field) => {
                            entry[field.dataset.mediaField] = field.value;
                        });
                        return {
                            id: entry.id || `media-${index + 1}`,
                            title: String(entry.title || `Media ${index + 1}`).trim() || `Media ${index + 1}`,
                            description: String(entry.description || '').trim(),
                            url: String(entry.url || '').trim(),
                            type: String(entry.type || 'video')
                        };
                    });
                    const result = await saveMediaLibrary(nextLibrary);
                    reportSaveOutcome(result, 'Media library');
                    renderOwnerPanel();
                    alert('Media library saved.');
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
                    const result = await saveMaterialsLibrary(nextMaterials);
                    reportSaveOutcome(result, 'Materials');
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
                    const result = await saveMaterialsLibrary(nextMaterials);
                    reportSaveOutcome(result, 'Materials');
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
                    const result = await saveMaterialsLibrary(materialEntries);
                    reportSaveOutcome(result, 'Materials');
                    renderMaterialsPage();
                    renderOwnerPanel();
                    alert('Material library saved.');
                    return;
                }

                if (action === "add-tutorial-video") {
                    const nextVideos = getTutorialVideos();
                    nextVideos.push({ id: `tutorial-${Date.now()}`, title: 'New tutorial', description: 'Describe this tutorial.', url: '', type: 'youtube' });
                    const result = await saveTutorialVideos(nextVideos);
                    reportSaveOutcome(result, 'Tutorials');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "remove-tutorial-video") {
                    const index = Number(target.dataset.tutorialIndex);
                    if (!Number.isInteger(index)) {
                        return;
                    }
                    const nextVideos = getTutorialVideos().filter((_, itemIndex) => itemIndex !== index);
                    const result = await saveTutorialVideos(nextVideos);
                    reportSaveOutcome(result, 'Tutorials');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "save-tutorial-videos") {
                    const mediaMap = new Map(getMediaLibrary().map((entry) => [String(entry.id), entry]));
                    const nextVideos = Array.from(panel.querySelectorAll('[data-video-field]')).reduce((items, field) => {
                        const item = field.closest('.owner-item');
                        const itemIndex = item && Number.isInteger(Number(item.dataset.tutorialIndex)) ? Number(item.dataset.tutorialIndex) : 0;
                        if (!items[itemIndex]) {
                            items[itemIndex] = {};
                        }
                        items[itemIndex][field.dataset.videoField] = field.value;
                        return items;
                    }, []);
                    const resolved = nextVideos.filter(Boolean).map((item) => {
                        const media = item.mediaLibraryId ? mediaMap.get(String(item.mediaLibraryId)) : null;
                        return {
                            ...item,
                            title: item.title || (media && media.title) || 'Untitled tutorial',
                            description: item.description || (media && media.description) || '',
                            url: item.url || (media && media.url) || '',
                            type: item.type || (media && media.type) || 'youtube'
                        };
                    });
                    const result = await saveTutorialVideos(resolved);
                    reportSaveOutcome(result, 'Tutorials');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    alert('Tutorial videos saved.');
                    return;
                }

                if (action === "add-business-video") {
                    const nextVideos = getBusinessVideos();
                    nextVideos.push({ id: `business-${Date.now()}`, title: 'New business video', description: 'Describe this video.', url: '', type: 'youtube' });
                    const result = await saveBusinessVideos(nextVideos);
                    reportSaveOutcome(result, 'Business media');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "remove-business-video") {
                    const index = Number(target.dataset.businessIndex);
                    if (!Number.isInteger(index)) {
                        return;
                    }
                    const nextVideos = getBusinessVideos().filter((_, itemIndex) => itemIndex !== index);
                    const result = await saveBusinessVideos(nextVideos);
                    reportSaveOutcome(result, 'Business media');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    return;
                }

                if (action === "save-business-videos") {
                    const mediaMap = new Map(getMediaLibrary().map((entry) => [String(entry.id), entry]));
                    const nextVideos = Array.from(panel.querySelectorAll('[data-business-video-field]')).reduce((items, field) => {
                        const item = field.closest('.owner-item');
                        const itemIndex = item && Number.isInteger(Number(item.dataset.businessIndex)) ? Number(item.dataset.businessIndex) : 0;
                        if (!items[itemIndex]) {
                            items[itemIndex] = {};
                        }
                        items[itemIndex][field.dataset.businessVideoField] = field.value;
                        return items;
                    }, []);
                    const resolved = nextVideos.filter(Boolean).map((item) => {
                        const media = item.mediaLibraryId ? mediaMap.get(String(item.mediaLibraryId)) : null;
                        return {
                            ...item,
                            title: item.title || (media && media.title) || 'Untitled business media',
                            description: item.description || (media && media.description) || '',
                            url: item.url || (media && media.url) || '',
                            type: item.type || (media && media.type) || 'youtube'
                        };
                    });
                    const result = await saveBusinessVideos(resolved);
                    reportSaveOutcome(result, 'Business media');
                    renderOwnerPanel();
                    renderMaterialsPage();
                    alert('Business videos saved.');
                    return;
                }

                if (action === 'save-site-settings') {
                    const nextSettings = {};
                    panel.querySelectorAll('[data-site-settings-field]').forEach((field) => {
                        const key = field.dataset.siteSettingsField;
                        nextSettings[key] = field.type === 'checkbox' ? field.checked : field.value;
                    });
                    const result = await saveSiteSettings(nextSettings);
                    applySiteSettings();
                    reportSaveOutcome(result, 'Site controls');
                    renderOwnerPanel();
                    alert('Site controls saved.');
                    return;
                }

                if (action === "save-owner-password") {
                    const password = String(panel.querySelector('[data-owner-password-field="password"]')?.value || '').trim();
                    const confirm = String(panel.querySelector('[data-owner-password-field="confirm"]')?.value || '').trim();
                    if (!password || password.length < 8) {
                        alert('Password must be at least 8 characters.');
                        return;
                    }
                    if (password !== confirm) {
                        alert('Password confirmation does not match.');
                        return;
                    }

                    let result;
                    if (window.BleedlightData && typeof window.BleedlightData.setOwnerPassword === 'function') {
                        result = await window.BleedlightData.setOwnerPassword(password);
                    } else {
                        localStorage.setItem('bleedlight-owner-password', password);
                        result = { data: password, persisted: true, live: false };
                    }

                    reportSaveOutcome(result, 'Owner password');
                    alert('Owner password updated.');
                    return;
                }

                if (action === "logout-owner") {
                    logoutOwner();
                    panel.classList.remove('is-open');
                    return;
                }
            });
        });

        panel.classList.add("is-open");
    }

    const pageName = body.dataset.page || '';

    navLinks.forEach(function (link) {
        const href = (link.getAttribute('href') || '').toLowerCase();
        const isActive = href === `${pageName}.html` ||
            (pageName === 'home' && (href === '#landing' || href === 'index.html'));
        link.classList.toggle('is-active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }

        link.addEventListener("click", function () {
            body.classList.remove("nav-open");
            navToggle.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
            updateNavState();
        });
    });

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
            if (Array.isArray(payload.orders)) {
                localStorage.setItem(orderStorageKey, JSON.stringify(payload.orders));
            }
            if (Array.isArray(payload.mediaLibrary)) {
                localStorage.setItem('bleedlight-media-library', JSON.stringify(payload.mediaLibrary));
            }
            if (payload.siteSettings && typeof payload.siteSettings === 'object') {
                localStorage.setItem('bleedlight-site-settings', JSON.stringify(payload.siteSettings));
            }

            applySiteSettings();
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

    async function openOwnerTools() {
        if (await isOwnerLoggedIn()) {
            if (document.body.dataset.page === 'owner') {
                renderOwnerPanel();
            } else {
                window.location.href = 'owner.html';
            }
            return;
        }

        if (await loginOwner()) {
            if (document.body.dataset.page === 'owner') renderOwnerPanel();
            else window.location.href = 'owner.html';
        }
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
            if (!navMenu.querySelector('.nav-close')) {
                const closeButton = document.createElement('button');
                closeButton.type = 'button';
                closeButton.className = 'nav-close';
                closeButton.setAttribute('aria-label', 'Close navigation');
                closeButton.textContent = 'Close';
                navMenu.insertBefore(closeButton, navMenu.firstChild);
            }

            const navLinksContainer = navMenu.querySelector('.nav-links');
            if (navLinksContainer && !navLinksContainer.querySelector('[data-owner-nav-link]')) {
                const ownerLink = document.createElement('a');
                ownerLink.href = 'owner.html';
                ownerLink.dataset.ownerNavLink = 'true';
                ownerLink.textContent = 'Owner Tools';
                navLinksContainer.appendChild(ownerLink);
            }

            if (navToggle.parentElement === navMenu) {
                navMenu.parentNode.insertBefore(navToggle, navMenu);
            }

            const closeNav = function () {
                body.classList.remove('nav-open');
                navToggle.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.setAttribute('aria-label', 'Open navigation');
            };

            const openNav = function () {
                body.classList.add('nav-open');
                navToggle.classList.add('is-open');
                navToggle.setAttribute('aria-expanded', 'true');
                navToggle.setAttribute('aria-label', 'Close navigation');
            };

            const updateNavState = function () {
                const isOpen = body.classList.contains("nav-open");
                if (window.innerWidth <= 840) {
                    navMenu.style.transform = isOpen ? "translateX(0)" : "translateX(-105%)";
                    navMenu.style.opacity = isOpen ? '1' : '0';
                    navMenu.style.visibility = isOpen ? 'visible' : 'hidden';
                } else {
                    closeNav();
                    navMenu.style.transform = "none";
                    navMenu.style.opacity = '1';
                    navMenu.style.visibility = 'visible';
                }
            };

            navToggle.addEventListener("click", function () {
                const isOpen = !body.classList.contains('nav-open');
                if (isOpen) openNav();
                else closeNav();
                updateNavState();
            });

            navMenu.querySelector('.nav-close')?.addEventListener('click', function () {
                closeNav();
                updateNavState();
            });

            navLinks.forEach(function (link) {
                const href = (link.getAttribute('href') || '').toLowerCase();
                const isActive = href === `${pageName}.html` ||
                    (pageName === 'home' && (href === '#landing' || href === 'index.html'));
                link.classList.toggle('is-active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }

                link.addEventListener("click", function () {
                    closeNav();
                    updateNavState();
                });
            });

            document.addEventListener('keydown', function (event) {
                if (event.key === 'Escape' && body.classList.contains('nav-open')) {
                    closeNav();
                    updateNavState();
                }
            });

            document.addEventListener('click', function (event) {
                if (window.innerWidth > 840 || !body.classList.contains('nav-open')) {
                    return;
                }
                const clickedInsideNav = navMenu.contains(event.target);
                const clickedToggle = navToggle.contains(event.target);
                if (!clickedInsideNav && !clickedToggle) {
                    closeNav();
                    updateNavState();
                }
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
        const fulfillmentInputs = checkoutForm.querySelectorAll("input[name='fulfillment-method']");
        const fulfillmentDetails = checkoutForm.querySelectorAll("[data-fulfillment-detail]");
        const shippingAddress = checkoutForm.querySelector("textarea[name='address']");

        const updateFulfillmentUI = function () {
            const selectedFulfillment = checkoutForm.querySelector("input[name='fulfillment-method']:checked")?.value || 'shipping';
            fulfillmentDetails.forEach((detail) => {
                const shouldShow = detail.dataset.fulfillmentDetail === selectedFulfillment;
                detail.hidden = !shouldShow;
            });

            if (shippingAddress) {
                shippingAddress.required = selectedFulfillment !== 'local-pickup';
                if (selectedFulfillment === 'local-pickup') {
                    shippingAddress.placeholder = 'Optional for local pickup';
                } else {
                    shippingAddress.placeholder = '';
                }
            }
        };

        paymentInputs.forEach((input) => {
            input.addEventListener("change", function () {
                paymentDetails.forEach((detail) => {
                    const shouldShow = detail.dataset.paymentDetail === input.value;
                    detail.hidden = !shouldShow;
                });
            });
        });

        fulfillmentInputs.forEach((input) => {
            input.addEventListener('change', updateFulfillmentUI);
        });

        updateFulfillmentUI();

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
            const selectedFulfillment = checkoutForm.querySelector("input[name='fulfillment-method']:checked")?.value || 'shipping';
            const fulfillmentLabel = selectedFulfillment === 'local-pickup' ? 'Local pickup' : 'Shipping';
            const orderData = new FormData(checkoutForm);
            const orderTotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
            const newOrder = {
                id: `order-${Date.now()}`,
                customerName: String(orderData.get('name') || 'Customer').trim(),
                email: String(orderData.get('email') || '').trim(),
                address: String(orderData.get('address') || '').trim(),
                fulfillmentMethod: fulfillmentLabel,
                pickupNotes: selectedFulfillment === 'local-pickup' ? String(orderData.get('pickup-notes') || '').trim() : '',
                paymentMethod: methodLabel,
                purchaseMethod: selectedMethod,
                cashAppTag: selectedMethod === 'cash-app' ? '$Bleedlightsanctum' : '',
                items: cart.map((item) => ({
                    id: item.id,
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

            const fulfillmentMessage = selectedFulfillment === 'local-pickup'
                ? ' Local pickup requested. We will contact you to schedule your pickup window.'
                : '';
            checkoutStatus.textContent = `Order recorded. Complete payment via ${methodLabel} to confirm the purchase.${fulfillmentMessage}`;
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
            updateFulfillmentUI();
        });
    }

    async function initialiseOwnerPage() {
        if (await isOwnerLoggedIn()) {
            renderOwnerPanel();
            return;
        }
        if (await loginOwner()) {
            renderOwnerPanel();
            return;
        }
        alert("Access denied.");
        window.location.href = 'index.html';
    }

    function initialiseSkipLink() {
        if (document.querySelector('.skip-link')) return;
        const link = document.createElement('a');
        link.className = 'skip-link';
        link.href = '#sanctum';
        link.textContent = 'Skip to main content';
        document.body.insertBefore(link, document.body.firstChild);
    }

    function initialiseImmersiveEffects() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.querySelectorAll('.district-card, .district-story, .district-products, .district-product-card').forEach((element) => {
                element.classList.add('is-revealed');
            });
            return;
        }

        let pointerFrame = 0;
        window.addEventListener('pointermove', function (event) {
            if (pointerFrame) return;
            pointerFrame = window.requestAnimationFrame(function () {
                const x = Math.round((event.clientX / window.innerWidth) * 100);
                const y = Math.round((event.clientY / window.innerHeight) * 100);
                document.documentElement.style.setProperty('--pointer-x', `${x}%`);
                document.documentElement.style.setProperty('--pointer-y', `${y}%`);
                pointerFrame = 0;
            });
        }, { passive: true });

        const targets = document.querySelectorAll('.district-card, .district-story, .district-products, .district-product-card');
        if (!('IntersectionObserver' in window)) {
            targets.forEach((element, index) => {
                window.setTimeout(() => element.classList.add('is-revealed'), index * 70);
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

        targets.forEach((element, index) => {
            if (element.classList.contains('district-product-card')) {
                element.style.animationDelay = `${(index % 3) * 90}ms`;
            }
            observer.observe(element);
        });
    }

    function isItemSoldOut(item) {
        if (!item) return false;
        const materials = Array.isArray(item.materials) ? item.materials : [];
        if (!materials.length) return Number(item.stock) <= 0;
        return materials.every((material) => material.available === false || Number(material.stock || 0) <= 0);
    }

    function getItemDistrict(item) {
        if (!item) return '';
        if (item.districtId) {
            const district = getDistricts().find((entry) => String(entry.id) === String(item.districtId));
            if (district) return district.name;
        }

        const districts = getDistricts();
        for (const district of districts) {
            if (Array.isArray(district.products) && district.products.some((entry) => String(entry.id) === String(item.id))) {
                return district.name;
            }
        }
        return '';
    }

    function startCommissionInquiry(item) {
        if (!item) return;
        const districtName = getItemDistrict(item);
        const pieceName = String(item.name || 'Archived piece');
        const params = new URLSearchParams({
            request: 'similar commission request',
            piece: pieceName,
            district: districtName
        });
        window.location.href = `contact.html?${params.toString()}`;
    }

    function initialiseCommissionPrefill() {
        if (!contactForm) return;
        const params = new URLSearchParams(window.location.search);
        const requestType = params.get('request');
        const pieceName = params.get('piece');
        const districtName = params.get('district');
        if (!requestType && !pieceName) return;

        const requestSelect = contactForm.querySelector('[name="request-type"]');
        const message = contactForm.querySelector('[name="message"]');
        if (requestSelect && requestType) {
            requestSelect.value = requestType;
        }
        if (message) {
            message.value = `I would like to request a similar piece to “${pieceName || 'the archived piece'}"${districtName ? ` from ${districtName}` : ''}. Please share timing, materials, and pricing.`;
        }
        formStatus.textContent = 'A similar commission inquiry has been prepared for you.';
    }

    if (document.body.dataset.page === 'districts') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderDistrictPage();
        initialiseNav();
        initialiseOwnerControls();
        updateCartUI();
        initialiseImmersiveEffects();
    } else if (document.body.dataset.page === 'product') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderProductPage();
        initialiseNav();
        initialiseOwnerControls();
        updateCartUI();
    } else if (document.body.dataset.page === 'shop') {
        syncFromBackend();
        syncOrdersFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderShopGrid();
        updateCartUI();
        initialiseNav();
        initialiseOwnerControls();
        initialiseImmersiveEffects();
    } else if (document.body.dataset.page === 'collections') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderCollectionsPage();
        initialiseNav();
        initialiseOwnerControls();
        initialiseImmersiveEffects();
    } else if (document.body.dataset.page === 'materials') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderMaterialsPage();
        initialiseNav();
        initialiseOwnerControls();
        initialiseImmersiveEffects();
    } else if (document.body.dataset.page === 'tutorials') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderMaterialsPage();
        initialiseNav();
        initialiseOwnerControls();
        initialiseImmersiveEffects();
    } else if (document.body.dataset.page === 'checkout') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderCheckoutPage();
        initialiseCheckoutForm();
        updateCartUI();
        initialiseNav();
        initialiseOwnerControls();
    } else if (document.body.dataset.page === 'owner') {
        initialiseOwnerPage();
    } else if (document.body.dataset.page === 'contact') {
        syncFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        initialiseNav();
        initialiseOwnerControls();
        initialiseContactForm();
        initialiseCommissionPrefill();
    } else {
        syncFromBackend();
        syncOrdersFromBackend();
        applyTheme(getTheme());
        applySiteSettings();
        renderDistrictShowcase();
        renderCatalogGrid();
        renderCollectionsPage();
        renderShopGrid();
        renderCheckoutPage();
        updateCartUI();
        initialiseSkipLink();
        initialiseNav();
        initialiseLanding();
        initialiseContactForm();
        initialiseCheckoutForm();
        initialiseOwnerControls();
        initialiseImmersiveEffects();
    }
})();