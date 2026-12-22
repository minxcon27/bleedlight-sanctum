(function () {
    const body = document.body;
    const title = document.getElementById("title");
    const subtitle = document.getElementById("subtitle");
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

    function compressHeroImage(file, target, preserveTransparency = false) {
        const reader = new FileReader();
        reader.onload = function () {
            const image = new Image();
            image.onload = function () {
                const maxDimension = 1920;
                const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
                canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
                const context = canvas.getContext('2d');
                if (!context) {
                    alert('This image could not be prepared on this device. Try a smaller image or paste an image URL.');
                    return;
                }
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                const outputType = preserveTransparency && ['image/png', 'image/webp'].includes(String(file.type || '').toLowerCase())
                    ? 'image/png'
                    : 'image/jpeg';
                target.value = canvas.toDataURL(outputType, 0.84);
                const isHeroSetting = target.dataset.siteSettingsField === 'homeHeroImage';
                const preview = isHeroSetting ? document.getElementById('owner-home-hero-preview') : null;
                if (preview) {
                    preview.src = target.value;
                }
                const status = isHeroSetting ? document.getElementById('home-hero-upload-status') : null;
                if (status) {
                    status.textContent = 'Optimized image ready. Save site controls to publish it.';
                }
                target.dispatchEvent(new Event('input', { bubbles: true }));
            };
            image.onerror = function () {
                alert('This image format could not be read by the browser. Choose a JPEG, PNG, or WebP image, or paste an image URL.');
            };
            image.src = String(reader.result || '');
        };
        reader.onerror = function () {
            alert('The selected image could not be read. Please try again or paste an image URL.');
        };
        reader.readAsDataURL(file);
    }

    function getPageEditSelector(element) {
        const parts = [];
        let current = element;
        while (current && current !== document.body) {
            if (current.id) {
                parts.unshift(`[id="${current.id}"]`);
                break;
            }
            const tagName = current.tagName.toLowerCase();
            const siblings = current.parentElement
                ? Array.from(current.parentElement.children).filter((sibling) => sibling.tagName === current.tagName)
                : [];
            const position = siblings.indexOf(current) + 1;
            parts.unshift(`${tagName}:nth-of-type(${position})`);
            current = current.parentElement;
        }
        return `body[data-page="${body.dataset.page || 'site'}"] > ${parts.join(' > ')}`;
    }

    function getPageEditableElements() {
        const excluded = '#owner-panel, script, style, svg, .carousel-pagination, .district-lore-icon';
        const textElements = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, a, button, span, label, option'))
            .filter((element) => {
                if (element.closest(excluded)) return false;
                if (element.matches('label')) return Array.from(element.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
                return element.children.length === 0 && element.textContent.trim();
            });
        const placeholderElements = Array.from(document.querySelectorAll('input[placeholder], textarea[placeholder]'))
            .filter((element) => !element.closest(excluded));
        const imageElements = Array.from(document.querySelectorAll('img'))
            .filter((element) => !element.closest(excluded) && !String(element.getAttribute('src') || '').startsWith('data:'));
        return { textElements, placeholderElements, imageElements };
    }

    function getEditableText(element) {
        if (element.matches('label')) {
            return Array.from(element.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent.trim()).filter(Boolean).join(' ');
        }
        return element.textContent.trim();
    }

    function setEditableText(element, value) {
        if (element.matches('label')) {
            const textNode = Array.from(element.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
            if (textNode) textNode.textContent = ` ${value} `;
            return;
        }
        element.textContent = value;
    }

    function renderPageEditFields() {
        const pageKey = body.dataset.page || 'site';
        const pageRoutes = [
            ['home', 'Homepage', 'index.html'],
            ['about', 'About / The Maker', 'about.html'],
            ['care', 'Care Guide', 'care.html'],
            ['checkout', 'Checkout', 'checkout.html'],
            ['collections', 'Collections', 'collections.html'],
            ['contact', 'Enter the Circle', 'contact.html'],
            ['districts', 'Districts', 'districts.html'],
            ['materials', 'Materials', 'materials.html'],
            ['shop', 'Shop', 'shop.html'],
            ['tutorials', 'Tutorials', 'tutorials.html']
        ];
        const savedEdits = getSiteSettings().pageEdits?.[pageKey] || {};
        const { textElements, placeholderElements, imageElements } = getPageEditableElements();
        const textFields = textElements.map((element) => {
            const selector = getPageEditSelector(element);
            const edit = savedEdits[selector] || {};
            const currentText = edit.text !== undefined ? edit.text : getEditableText(element);
            const common = `data-page-edit-field="${escapeHtml(selector)}"`;
            const hrefField = element.matches('a')
                ? `<label>Link destination<input type="text" inputmode="url" ${common} data-page-edit-property="href" value="${escapeHtml(edit.href !== undefined ? edit.href : element.getAttribute('href') || '')}"></label>`
                : '';
            return `<div class="page-edit-row"><label>${escapeHtml(element.tagName.toLowerCase())} text<textarea ${common} data-page-edit-property="text" rows="2">${escapeHtml(currentText)}</textarea></label>${hrefField}</div>`;
        }).join('');
        const placeholderFields = placeholderElements.map((element) => {
            const selector = getPageEditSelector(element);
            const edit = savedEdits[selector] || {};
            return `<div class="page-edit-row"><label>Form placeholder<textarea data-page-edit-field="${escapeHtml(selector)}" data-page-edit-property="placeholder" rows="2">${escapeHtml(edit.placeholder !== undefined ? edit.placeholder : element.getAttribute('placeholder') || '')}</textarea></label></div>`;
        }).join('');
        const imageFields = imageElements.map((image) => {
            const selector = getPageEditSelector(image);
            const edit = savedEdits[selector] || {};
            const common = `data-page-edit-field="${escapeHtml(selector)}"`;
            return `<div class="page-edit-row page-image-edit-row"><label>Image URL<input type="text" inputmode="url" ${common} data-page-edit-property="src" value="${escapeHtml(edit.src !== undefined ? edit.src : image.getAttribute('src') || '')}"></label><label>Image description<input type="text" ${common} data-page-edit-property="alt" value="${escapeHtml(edit.alt !== undefined ? edit.alt : image.getAttribute('alt') || '')}"></label><label class="upload-label">Replace image from device<input type="file" accept="image/*" data-upload-field="${escapeHtml(selector)}" data-upload-compress="page-image"></label></div>`;
        }).join('');

        return `
            <div class="owner-section owner-tab-panel" data-owner-panel="page-editor">
                <h4>Page text, links & images</h4>
                <p class="owner-help-text">Choose a storefront page, then open its Owner Tools to edit the visible text, navigation labels and destinations, or image URLs. Theme controls apply across the whole site; page edits are saved for the selected page.</p>
                <div class="owner-row page-editor-route-picker">
                    <label>Page to customize
                        <select data-page-editor-route>
                            ${pageRoutes.map(([key, label, href]) => `<option value="${href}" ${pageKey === key ? 'selected' : ''}>${label}</option>`).join('')}
                        </select>
                    </label>
                    <button type="button" class="secondary-button" data-action="open-page-editor-route">Open page editor</button>
                </div>
                <details class="page-editor-details">
                    <summary>Edit ${escapeHtml(pageKey)} page content (${textElements.length + placeholderElements.length} text/link items · ${imageElements.length} images)</summary>
                    <div class="page-editor-list">${textFields || '<p>No editable text found on this page.</p>'}${placeholderFields}${imageFields || '<p>No static images found on this page.</p>'}</div>
                    <div class="owner-actions"><button type="button" data-action="save-page-edits">Save page edits</button></div>
                </details>
            </div>
        `;
    }

    function applyPageEdits() {
        const pageKey = body.dataset.page || 'site';
        const edits = getSiteSettings().pageEdits?.[pageKey] || {};
        Object.entries(edits).forEach(([selector, edit]) => {
            let element;
            try {
                element = document.querySelector(selector);
            } catch (error) {
                return;
            }
            if (!element || element.closest('#owner-panel')) {
                return;
            }
            if (edit.text !== undefined && !element.matches('img, input, textarea, select')) {
                setEditableText(element, edit.text);
            }
            if (edit.href !== undefined && element.matches('a') && !/^\s*(javascript|data):/i.test(edit.href)) {
                element.setAttribute('href', edit.href);
            }
            if (edit.src !== undefined && element.matches('img') && /^(https?:|\/|\.|data:image\/)/i.test(edit.src)) {
                element.setAttribute('src', edit.src);
            }
            if (edit.alt !== undefined && element.matches('img')) {
                element.setAttribute('alt', edit.alt);
            }
            if (edit.placeholder !== undefined && element.matches('input, textarea')) {
                element.setAttribute('placeholder', edit.placeholder);
            }
        });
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

        const heroImage = document.querySelector('.home-hero-media img');
        if (heroImage && settings.homeHeroImage) {
            heroImage.src = settings.homeHeroImage;
        }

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
        applyPageEdits();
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
        root.style.setProperty('--heading-font', rootTheme.headingFont || '"Cinzel Decorative", "Cinzel", Georgia, serif');
        root.style.setProperty('--body-font', rootTheme.bodyFont || '"Manrope", "Segoe UI", sans-serif');
        root.style.setProperty('--ui-font', rootTheme.bodyFont || '"Manrope", "Segoe UI", sans-serif');
        root.style.setProperty('--card-radius', `${Math.max(4, Math.min(36, Number(rootTheme.cardRadius) || 20))}px`);
        root.style.setProperty('--nav-background', rootTheme.navBackground || 'rgba(47, 19, 13, 0.94)');
        root.style.setProperty('--nav-text', rootTheme.navText || '#fff2d6');
        root.style.setProperty('--nav-border', rootTheme.navBorder || 'rgba(244, 215, 138, 0.38)');

        const brandName = rootTheme.brandName || 'Bleedlight Sanctum';
        document.querySelectorAll('.nav-logo').forEach((element) => {
            element.innerHTML = `
                <img src="${escapeHtml(rootTheme.logoImage || 'assets/logo.svg')}" alt="${escapeHtml(brandName)} logo">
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

    function colorInputValue(value, fallback) {
        const color = String(value || fallback || '#000000').trim();
        if (/^#[\da-f]{6}$/i.test(color)) return color;
        if (/^#[\da-f]{3}$/i.test(color)) return `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`;
        const rgb = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
        if (rgb) return `#${rgb.slice(1, 4).map((part) => Math.max(0, Math.min(255, Number(part))).toString(16).padStart(2, '0')).join('')}`;
        return fallback || '#000000';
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

                const compressMode = this.dataset.uploadCompress || '';
                const maxFileBytes = compressMode ? 12 * 1024 * 1024 : getMaxUploadBytes();
                if (file.size > maxFileBytes) {
                    const maxSizeLabel = compressMode ? '12MB' : '10MB';
                    alert(`That file is too large to store in the current editor workflow. Please keep media under ${maxSizeLabel} or host it externally and paste a URL.`);
                    this.value = '';
                    return;
                }
                const targetName = this.dataset.uploadTarget;
                const scope = this.closest('.owner-item') || this.closest('.owner-collection') || this.closest('.owner-card') || document.body;
                const target = scope.querySelector(`[data-district-field="${targetName}"]`) || scope.querySelector(`[data-item-field="${targetName}"]`) || scope.querySelector(`[data-product-field="${targetName}"]`) || scope.querySelector(`[data-material-field="${targetName}"]`) || scope.querySelector(`[data-collection-field="${targetName}"]`);
                if (!target) return;
                if (compressMode) {
                    const fileType = String(file.type || '').toLowerCase();
                    if (fileType && !fileType.startsWith('image/')) {
                        alert('Please choose an image file.');
                        this.value = '';
                        return;
                    }
                    compressHeroImage(file, target, compressMode === 'logo-image');
                    return;
                }
                const reader = new FileReader();
                reader.onload = function () { target.value = reader.result; };
                reader.readAsDataURL(file);
            };
        });

        document.querySelectorAll('input[data-upload-field]').forEach((input) => {
            input.onchange = function () {
                const file = this.files && this.files[0];
                if (!file) {
                    return;
                }

                const isPageImage = ['page-image', 'logo-image'].includes(this.dataset.uploadCompress);
                const maxFileBytes = this.dataset.uploadCompress === 'hero-image' || isPageImage ? 12 * 1024 * 1024 : getMaxUploadBytes();
                if (file.size > maxFileBytes) {
                    const maxSizeLabel = this.dataset.uploadCompress === 'hero-image' || isPageImage ? '12MB' : '10MB';
                    alert(`That file is too large to store in the current editor workflow. Please keep media under ${maxSizeLabel} or host it externally and paste a URL.`);
                    this.value = '';
                    return;
                }

                const targetName = this.dataset.uploadField;
                const scope = this.closest('.owner-item') || this.closest('.owner-collection') || document.body;
                const target = scope.querySelector(`[data-video-field="${targetName}"]`) || scope.querySelector(`[data-business-video-field="${targetName}"]`) || scope.querySelector(`[data-theme-field="${targetName}"]`) || scope.querySelector(`[data-media-field="${targetName}"]`) || scope.querySelector(`[data-site-settings-field="${targetName}"]`) || Array.from(document.querySelectorAll('[data-page-edit-field]')).find((field) => field.dataset.pageEditField === targetName);
                if (!target) {
                    return;
                }

                if (['hero-image', 'page-image', 'logo-image'].includes(this.dataset.uploadCompress)) {
                    const fileType = String(file.type || '').toLowerCase();
                    if (fileType && !fileType.startsWith('image/')) {
                        alert('Please choose an image file for the homepage hero.');
                        this.value = '';
                        return;
                    }
                    compressHeroImage(file, target, this.dataset.uploadCompress === 'logo-image');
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
            if (!response.ok) return false;
            const payload = await response.json();
            return Boolean(payload && payload.authenticated === true);
        } catch (error) {
            return false;
        }
    }

    async function loginOwner() {
        const passwordAttempt = window.prompt("Enter owner password");
        if (passwordAttempt === null) return false;
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: passwordAttempt })
            });
            if (!response.ok) {
                alert(response.status === 503 ? "Owner access is not configured on the server." : "Access denied.");
                return false;
            }
            setOwnerLoggedIn(true);
            return true;
        } catch (error) {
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

    function bindHomeCarousel(slidesRoot, controlsRoot, label) {
        if (!slidesRoot || !controlsRoot) {
            return;
        }

        const slides = Array.from(slidesRoot.querySelectorAll('[data-carousel-slide]'));
        if (!slides.length) {
            controlsRoot.innerHTML = '';
            return;
        }

        controlsRoot.innerHTML = `
            <button type="button" class="carousel-arrow" data-carousel-step="-1" aria-label="Previous ${escapeHtml(label)}">&#8592;</button>
            <div class="carousel-pagination" aria-label="Choose a ${escapeHtml(label)} slide">
                ${slides.map((slide, index) => `<button type="button" class="carousel-dot" data-carousel-index="${index}" aria-label="Go to ${escapeHtml(label)} ${index + 1}"${index === 0 ? ' aria-current="true"' : ''}></button>`).join('')}
            </div>
            <span class="carousel-status" aria-live="polite">1 of ${slides.length}</span>
            <button type="button" class="carousel-arrow" data-carousel-step="1" aria-label="Next ${escapeHtml(label)}">&#8594;</button>
        `;

        let currentIndex = 0;
        const showSlide = (nextIndex) => {
            currentIndex = (nextIndex + slides.length) % slides.length;
            slides.forEach((slide, index) => {
                const isCurrent = index === currentIndex;
                slide.hidden = !isCurrent;
                slide.classList.toggle('is-current', isCurrent);
                if (isCurrent) {
                    slide.querySelector('.district-card')?.classList.add('is-revealed');
                }
            });
            controlsRoot.querySelectorAll('[data-carousel-index]').forEach((button, index) => {
                if (index === currentIndex) {
                    button.setAttribute('aria-current', 'true');
                } else {
                    button.removeAttribute('aria-current');
                }
            });
            const status = controlsRoot.querySelector('.carousel-status');
            if (status) {
                status.textContent = `${currentIndex + 1} of ${slides.length}`;
            }
        };

        controlsRoot.querySelectorAll('[data-carousel-step]').forEach((button) => {
            button.addEventListener('click', () => showSlide(currentIndex + Number(button.dataset.carouselStep)));
        });
        controlsRoot.querySelectorAll('[data-carousel-index]').forEach((button) => {
            button.addEventListener('click', () => showSlide(Number(button.dataset.carouselIndex)));
        });
        showSlide(0);
    }

    function getDistrictLoreIcon(district) {
        const iconNameByDistrict = {
            'opaline-district': 'prism',
            'ember-quarter': 'flame',
            'lucent-vault': 'vault',
            'nocturne-atelier': 'moon',
            'verdant-reliquary': 'leaf',
            'glasswork-crown': 'crown',
            'celestial-forge': 'orbit',
            'crimson-archive': 'drop',
            'astral-coast': 'wave'
        };
        const iconName = iconNameByDistrict[district.id] || 'sigil';
        const iconPaths = {
            prism: '<path d="M12 2 3.5 8 12 22l8.5-14L12 2Z"/><path d="m3.5 8 17 0M12 2v20M3.5 8 12 13l8.5-5"/>',
            flame: '<path d="M12 22c5 0 8-3.4 8-8 0-3.3-2-5.8-5.5-9-.1 3-1.6 4.5-3 5.2C11.3 6.7 9 4.5 7 3c.4 4.1-3 6.5-3 11 0 4.6 3.2 8 8 8Z"/><path d="M12 22c-2.1-1.2-3-2.8-3-4.5 0-1.5 1-2.8 2.6-4.2.3 1.5 1 2.1 2 2.8 1.2 1.7.7 4.5-1.6 5.9Z"/>',
            vault: '<path d="M4 21V7l8-4 8 4v14H4Z"/><path d="M8 21v-9h8v9M12 12v9M7 8h.01M17 8h.01"/>',
            moon: '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.7 8.7 0 1 0 20.5 15.5Z"/><path d="m16.5 4 .8 1.7L19 6.5l-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7Z"/>',
            leaf: '<path d="M20 4C10 3 4 7 4 14a6 6 0 0 0 6 6c7 0 11-7 10-16Z"/><path d="M4 21c3-6 7-9 13-13M10 15l-.5-4M14 12l4 .5"/>',
            crown: '<path d="m3 8 5 4 4-8 4 8 5-4-2 12H5L3 8Z"/><path d="M6 17h12"/>',
            orbit: '<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)"/><path d="M18.5 4.5h.01M5 18l-1 2"/>',
            drop: '<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
            wave: '<path d="M2 9c3-3 5 3 8 0s5 3 8 0 4-1 4-1M2 15c3-3 5 3 8 0s5 3 8 0 4-1 4-1M4 20h16"/>',
            sigil: '<circle cx="12" cy="12" r="8.5"/><path d="m12 5 2.2 4.8L19 12l-4.8 2.2L12 19l-2.2-4.8L5 12l4.8-2.2L12 5Z"/>'
        };
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[iconName]}</svg>`;
    }

    function renderHomeCollectionShowcase() {
        const showcase = document.getElementById('home-collection-showcase');
        if (!showcase) {
            return;
        }

        const collections = getCollections();
        if (!collections.length) {
            showcase.innerHTML = '<p class="empty-state">Collections are being prepared for the Sanctum.</p>';
            return;
        }

        showcase.innerHTML = collections.map((collection, index) => {
            const image = getPrimaryImage(collection);
            const pieceCount = Array.isArray(collection.items) ? collection.items.length : 0;
            const district = getDistricts().find((entry) => String(entry.id) === String(collection.districtId));
            return `
                <article class="home-carousel-slide collection-slide" data-carousel-slide${index ? ' hidden' : ''}>
                    <a class="home-collection-card" href="collections.html?collection=${encodeURIComponent(collection.id)}" style="--collection-accent:${escapeHtml(collection.accent || '#d9a63a')}">
                        <div class="home-collection-image"><img src="${escapeHtml(image)}" alt="${escapeHtml(collection.name)} collection" loading="lazy"></div>
                        <div class="home-collection-copy">
                            <span class="home-collection-kicker">${escapeHtml(district ? district.name : 'Sanctum collection')}</span>
                            <h4>${escapeHtml(collection.name)}</h4>
                            <p>${escapeHtml(collection.description || 'A curated collection of sacred pieces.')}</p>
                            <span class="home-collection-link">Explore collection <span aria-hidden="true">↗</span></span>
                            <span class="home-collection-count">${pieceCount} ${pieceCount === 1 ? 'piece' : 'pieces'}</span>
                        </div>
                    </a>
                </article>
            `;
        }).join('');
        bindHomeCarousel(showcase, document.getElementById('collection-carousel-controls'), 'collection');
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
            const requestedId = new URLSearchParams(window.location.search).get('collection');
            const selectedCollection = collections.find((entry) => String(entry.id) === String(requestedId)) || collections[0];
            openCollectionDetail(selectedCollection.id);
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
            const archiveLabel = isItemSoldOut(item) && item.archiveLabel
                ? `<span class="archive-badge">${escapeHtml(item.archiveLabel)}</span>`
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

        const districts = getDistricts().filter((district) => district.active);
        const isHomePage = document.body.dataset.page === 'home';
        districtContainer.innerHTML = districts.map((district, index) => {
            const accent = district.accent || '#d9a63a';
            const tag = district.highlighted ? 'Featured district' : 'District experience';
            const metalProfile = getDistrictMetalProfile(district);
            const theme = district.theme || {};
            const sparkleColor = theme.sparkleColor || theme.sparkle || '#f5dca0';
            const sparkleOpacity = Number(theme.sparkleOpacity) > 0 ? Number(theme.sparkleOpacity) : 0.8;
            const features = Array.isArray(district.features) && district.features.length
                ? district.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')
                : '<li>Hand-finished details</li>';
            const cardMarkup = `
                <article class="district-card ${district.highlighted ? 'is-featured' : ''}${isHomePage ? ' is-revealed' : ''}" style="border-top: 4px solid ${escapeHtml(accent)}; --district-sparkle-color: ${escapeHtml(sparkleColor)}; --district-sparkle-opacity: ${sparkleOpacity}; --district-metal:${escapeHtml(metalProfile.gradient)};">
                    <div class="district-card-image">
                        <img src="${escapeHtml(district.featuredImage || district.image || 'assets/images/cherry-heart-hero.jpg')}" alt="${escapeHtml(district.name)} district preview">
                        <span class="district-lore-icon" title="${escapeHtml(district.name)} lore sigil">${getDistrictLoreIcon(district)}</span>
                    </div>
                    <div class="district-card-body">
                        <span class="district-tag" style="border-color: ${escapeHtml(accent)}; color: ${escapeHtml(accent)};">${escapeHtml(tag)}</span>
                        <p class="district-metal-chip">${escapeHtml(metalProfile.title)}</p>
                        <h4>${escapeHtml(district.name)}</h4>
                        <p class="district-tagline">${escapeHtml(district.tagline || 'A sanctuary of craft')}</p>
                        <p class="district-alloy-note">Alloy blend: ${escapeHtml(metalProfile.blend)}</p>
                        <p>${escapeHtml(district.description || 'A curated district for the Sanctum.')}</p>
                        <ul class="district-features">${features}</ul>
                        <a class="district-enter-button" href="districts.html?id=${encodeURIComponent(district.id)}">Enter ${escapeHtml(district.name)}</a>
                    </div>
                </article>
            `;
            return isHomePage
                ? `<div class="home-carousel-slide" data-carousel-slide${index ? ' hidden' : ''}>${cardMarkup}</div>`
                : cardMarkup;
        }).join('') || '<p class="empty-state">No districts are currently available.</p>';

        if (isHomePage) {
            districtContainer.classList.add('home-carousel-track');
            bindHomeCarousel(districtContainer, document.getElementById('district-carousel-controls'), 'district');
        } else {
            districtContainer.classList.remove('home-carousel-track');
        }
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

        const districtId = new URLSearchParams(window.location.search).get('id');
        const directory = document.getElementById('district-showcase');
        const header = document.querySelector('.district-header');
        if (!districtId) {
            if (directory) directory.hidden = false;
            if (header) header.hidden = false;
            container.innerHTML = '';
            document.body.classList.remove('in-district');
            renderDistrictShowcase();
            document.querySelectorAll('#district-showcase .district-card').forEach((card) => card.classList.add('is-revealed'));
            return;
        }
        const district = getDistricts().find((entry) => entry.active && String(entry.id) === districtId);
        if (!district) {
            if (directory) directory.hidden = true;
            if (header) header.hidden = true;
            document.body.classList.remove('in-district');
            container.innerHTML = '<p class="empty-state">This district is unavailable or could not be found. <a href="districts.html">Explore the district directory</a>.</p>';
            return;
        }
        if (directory) directory.hidden = true;
        if (header) header.hidden = true;
        setSelectedDistrictId(district.id);

        const theme = district.theme || {};
        const catalog = getCatalog();
        const districtProducts = catalog.filter((item) => String(item.districtId || '') === String(district.id));
        const signatureProducts = (district.signatureProductIds || []).map((id) => catalog.find((item) => String(item.id) === String(id))).filter(Boolean);
        document.body.style.setProperty('--district-page-start', theme.backgroundStart || '#0d1017');
        document.body.style.setProperty('--district-page-mid', theme.backgroundMid || '#1a1a2a');
        document.body.style.setProperty('--district-page-end', theme.backgroundEnd || '#43304f');
        document.body.style.setProperty('--district-page-accent', theme.accent || district.accent || '#d7b6ff');
        document.body.classList.add('in-district');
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
                        <a href="districts.html" class="secondary-button">Explore all districts</a>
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
                    ${district.extendedLore ? `<details class="district-unseal"><summary>Unseal Lore <span aria-hidden="true">↗</span></summary><p>${escapeHtml(district.extendedLore)}</p></details>` : ''}
                </div>
                <div class="district-feature-list shell-panel">
                    <h3>District traits</h3>
                    <ul>
                        ${(Array.isArray(district.features) && district.features.length ? district.features : ['Hand-finished details']).map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')}
                    </ul>
                </div>
            </section>
            <section class="district-signatures shell-panel" aria-labelledby="district-signatures-title">
                <p class="eyebrow">A collector’s selection</p>
                <h2 id="district-signatures-title">Signature pieces</h2>
                ${signatureProducts.length ? `<div class="district-signature-grid">${signatureProducts.map((item) => `<a class="district-signature-card" href="product.html?id=${encodeURIComponent(item.id)}"><img src="${escapeHtml(getPrimaryImage(item))}" alt="${escapeHtml(item.name)}"><span><strong>${escapeHtml(item.name)}</strong><small>${formatPrice(item.price)} · Explore piece ↗</small></span></a>`).join('')}</div>` : ''}
            </section>
            <section id="district-products" class="district-products shell-panel">
                <div class="district-products-header">
                    <div>
                        <p class="eyebrow">Associated pieces</p>
                        <h3>Jewelry from ${escapeHtml(district.name)}</h3>
                    </div>
                    <a href="districts.html" class="secondary-button">District directory</a>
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
        container.querySelectorAll('.district-story, .district-products, .district-product-card').forEach((element) => element.classList.add('is-revealed'));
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

        const items = getCatalog();
        const districts = getDistricts();
        const sectionMap = new Map();

        const districtByItemId = new Map();
        districts.forEach((district) => {
            if (!district || !Array.isArray(district.products)) {
                return;
            }
            district.products.forEach((product) => {
                if (!product || !product.id || districtByItemId.has(String(product.id))) {
                    return;
                }
                districtByItemId.set(String(product.id), district);
            });
        });

        items.forEach((item) => {
            const linkedDistrict = (item && item.districtId)
                ? districts.find((district) => String(district.id) === String(item.districtId))
                : districtByItemId.get(String(item && item.id));

            const sectionId = linkedDistrict ? String(linkedDistrict.id || linkedDistrict.name || 'district') : 'uncategorized';
            const sectionName = linkedDistrict ? String(linkedDistrict.name || 'District') : 'Sanctum Selection';
            const sectionAccent = linkedDistrict
                ? String((linkedDistrict.theme && linkedDistrict.theme.accent) || linkedDistrict.accent || '#d9a63a')
                : '#d9a63a';

            if (!sectionMap.has(sectionId)) {
                sectionMap.set(sectionId, {
                    id: sectionId,
                    name: sectionName,
                    accent: sectionAccent,
                    items: []
                });
            }

            sectionMap.get(sectionId).items.push(item);
        });

        const groupedSections = Array.from(sectionMap.values());

        if (!groupedSections.length) {
            grid.innerHTML = '<p class="empty-state">No products available yet.</p>';
            return;
        }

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
        const pageEditorMarkup = renderPageEditFields();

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
                <button type="button" class="owner-tab-button" data-owner-tab="page-editor">Page editor</button>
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
                                <label>
                                    Collection image URL
                                    <input type="text" data-collection-field="image" value="${escapeHtml(collection.image || '')}">
                                </label>
                                <label class="upload-label">
                                    Upload collection image
                                    <input type="file" accept="image/*" data-upload-target="image" data-upload-compress="product-image">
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
                    <p class="owner-meta-note">Create one product once, then place it in collections, a district, the standalone shop, or on sale. One product can belong to multiple placements.</p>
                    <div class="owner-list product-owner-list">
                        ${(() => {
                            const catalog = getCatalog();
                            const uniqueCatalog = catalog.filter((item, index, list) => list.findIndex((candidate) => String(candidate.id) === String(item.id)) === index);
                            return uniqueCatalog.map((item) => {
                                const collectionIds = getCollections()
                                    .filter((collection) => (Array.isArray(collection.items) ? collection.items : []).some((entry) => String(entry.id) === String(item.id)))
                                    .map((collection) => String(collection.id));
                                return `
                                    <div class="owner-item product-owner-card" data-product-id="${escapeHtml(item.id)}">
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
                                                Regular price
                                                <input data-product-field="price" value="${escapeHtml(item.price)}" type="number" min="0" step="0.01">
                                            </label>
                                        </div>
                                        <div class="owner-row">
                                            <label>
                                                Category / collection group
                                                <select data-product-field="category">
                                                    ${['Earrings','Necklaces','Rings','Bracelets','Anklets','Hair Jewelry','Accessories','Sets','Other'].map((category) => `<option value="${escapeHtml(category)}" ${String(item.category || 'Other') === category ? 'selected' : ''}>${escapeHtml(category)}</option>`).join('')}
                                                </select>
                                            </label>
                                            <label>
                                                District
                                                <select data-product-field="districtId">
                                                    <option value="" ${!item.districtId ? 'selected' : ''}>No district</option>
                                                    ${getDistricts().map((district) => `<option value="${escapeHtml(district.id)}" ${String(item.districtId || '') === String(district.id) ? 'selected' : ''}>${escapeHtml(district.name)}</option>`).join('')}
                                                </select>
                                            </label>
                                        </div>
                                        <label>
                                            Image URL
                                            <input data-product-field="image" value="${escapeHtml(item.image)}" type="text">
                                        </label>
                                        <label class="upload-label">
                                            Upload product image
                                            <input type="file" accept="image/*" data-upload-target="image" data-upload-compress="collection-image">
                                        </label>
                                        <label>
                                            Description
                                            <textarea data-product-field="description">${escapeHtml(item.description)}</textarea>
                                        </label>
                                        <fieldset class="owner-product-collections">
                                            <legend>Themed collections</legend>
                                            ${getCollections().map((collection) => `
                                                <label class="checkbox-row">
                                                    <input type="checkbox" data-product-collection-id="${escapeHtml(collection.id)}" ${collectionIds.includes(String(collection.id)) ? 'checked' : ''}>
                                                    ${escapeHtml(collection.name)}
                                                </label>
                                            `).join('')}
                                        </fieldset>
                                        <div class="owner-row product-status-row">
                                            <label class="checkbox-row">
                                                <input type="checkbox" data-product-field="standalone" ${item.standalone ? 'checked' : ''}>
                                                Standalone item
                                            </label>
                                            <label class="checkbox-row">
                                            </label>
                                            <label>
                                                Sale price
                                                <input data-product-field="salePrice" value="${escapeHtml(item.salePrice || '')}" type="number" min="0" step="0.01" placeholder="Optional">
                                            </label>
                                        </div>
                                        <div class="material-editor">
                                            <div class="material-list-editor">
                                                ${(Array.isArray(item.materials) && item.materials.length ? item.materials : [{ name: 'Classic', available: true, stock: 999 }]).map((material, materialIndex) => materialEditorRow(material, materialIndex)).join('')}
                                            </div>
                                            <button type="button" class="secondary-button small-button" data-action="add-material-to-item">Add material</button>
                                        </div>
                                        <div class="owner-actions compact">
                                            <button type="button" class="secondary-button small-button" data-action="remove-product" data-product-id="${escapeHtml(item.id)}">Remove product</button>
                                        </div>
                                    </div>
                                `;
                            }).join('') || '<p class="empty-state">No products added yet.</p>';
                        })()}
                    </div>
                    <div class="owner-actions">
                        <button type="button" class="secondary-button" data-action="add-product">Add product</button>
                        <button type="button" data-action="save-products">Save products</button>
                    </div>
                </div>

                <div class="owner-section owner-tab-panel" data-owner-panel="districts">
                    <h4>District storefronts</h4>
                    <p class="owner-meta-note">Choose which districts are active and which have featured styling, then save your changes. Inactive districts are hidden from the district directory and cannot be opened directly.</p>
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
                                    <input type="file" accept="image/*" data-upload-target="featuredImage" data-upload-compress="district-image">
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
                                    Extra lore (revealed by Unseal Lore)
                                    <textarea data-district-field="extendedLore">${escapeHtml(district.extendedLore || '')}</textarea>
                                </label>
                                <fieldset class="owner-product-collections">
                                    <legend>Signature pieces</legend>
                                    <p class="owner-meta-note">Choose products to feature below the lore. Leave unchecked to keep this section empty.</p>
                                    ${getCatalog().map((item) => `<label class="checkbox-row"><input type="checkbox" data-signature-product-id="${escapeHtml(item.id)}" ${(district.signatureProductIds || []).includes(String(item.id)) ? 'checked' : ''}> ${escapeHtml(item.name)}</label>`).join('') || '<p class="owner-meta-note">Add products before selecting signature pieces.</p>'}
                                </fieldset>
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
                                </div>
                                <fieldset class="owner-product-collections">
                                    <legend>District visibility and highlight</legend>
                                    <label class="checkbox-row">
                                        <input type="checkbox" data-district-field="active" ${district.active ? 'checked' : ''}>
                                        Active district (visible and available in storefront)
                                    </label>
                                    <label class="checkbox-row">
                                        <input type="checkbox" data-district-field="highlighted" ${district.highlighted ? 'checked' : ''}>
                                        Highlight district (featured styling when active)
                                    </label>
                                </fieldset>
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
                            <input type="color" data-theme-field="sparkle" value="${colorInputValue(theme.sparkle, '#ffdd9b')}">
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
                            <input type="color" data-theme-field="mutedText" value="${colorInputValue(theme.mutedText, '#f3e2c3')}">
                        </label>
                        <label>
                            Border tone (cards and dividers)
                            <input type="color" data-theme-field="borderColor" value="${colorInputValue(theme.borderColor, '#ff82a0')}">
                        </label>
                        <label>
                            Panel border (shell panels)
                            <input type="color" data-theme-field="panelBorder" value="${colorInputValue(theme.panelBorder, '#ffac5c')}">
                        </label>
                        <label>
                            Header background
                            <input type="color" data-theme-field="navBackground" value="${colorInputValue(theme.navBackground, '#2f130d')}">
                        </label>
                        <label>
                            Header text
                            <input type="color" data-theme-field="navText" value="${colorInputValue(theme.navText, '#fff2d6')}">
                        </label>
                        <label>
                            Header border
                            <input type="color" data-theme-field="navBorder" value="${colorInputValue(theme.navBorder, '#f4d78a')}">
                        </label>
                        <label class="full-width">
                            Brand name
                            <input type="text" data-theme-field="brandName" value="${escapeHtml(theme.brandName || 'Bleedlight Sanctum')}">
                        </label>
                        <label>
                            Heading font
                            <select data-theme-field="headingFont">
                                <option value='"Cinzel Decorative", "Cinzel", Georgia, serif' ${String(theme.headingFont || '').includes('Cinzel Decorative') ? 'selected' : ''}>Cinzel Decorative</option>
                                <option value='"Cormorant Garamond", Georgia, serif' ${String(theme.headingFont || '').includes('Cormorant') ? 'selected' : ''}>Cormorant Garamond</option>
                                <option value='Georgia, serif' ${String(theme.headingFont || '').startsWith('Georgia') ? 'selected' : ''}>Georgia</option>
                            </select>
                        </label>
                        <label>
                            Body font
                            <select data-theme-field="bodyFont">
                                <option value='"Manrope", "Segoe UI", sans-serif' ${String(theme.bodyFont || '').includes('Manrope') ? 'selected' : ''}>Manrope</option>
                                <option value='"Cormorant Garamond", Georgia, serif' ${String(theme.bodyFont || '').includes('Cormorant') ? 'selected' : ''}>Cormorant Garamond</option>
                                <option value='Arial, sans-serif' ${String(theme.bodyFont || '').startsWith('Arial') ? 'selected' : ''}>Arial</option>
                            </select>
                        </label>
                        <label class="full-width">
                            Card corner radius
                            <input type="range" min="4" max="36" step="1" data-theme-field="cardRadius" value="${Number(theme.cardRadius) || 20}">
                        </label>
                        <label class="full-width">
                            Header logo image URL
                            <input type="text" inputmode="url" autocomplete="url" placeholder="Paste an image URL or upload from your device" data-theme-field="logoImage" value="${escapeHtml(theme.logoImage || 'assets/logo.svg')}">
                        </label>
                        <label class="upload-label full-width">
                            Upload header logo from device
                            <input type="file" accept="image/*" data-upload-field="logoImage" data-upload-compress="logo-image">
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

                ${pageEditorMarkup}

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
                                    <input type="file" accept="video/*,audio/*" data-upload-field="url" data-upload-mode="dataurl">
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
                                    <input type="file" accept="video/*,audio/*" data-upload-field="url" data-upload-mode="dataurl">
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
                                    <input type="file" accept="video/*,audio/*" data-upload-field="url" data-upload-mode="dataurl">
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
                        <input type="file" accept="video/*,audio/*,image/*" data-upload-field="featuredSeasonalDropMediaUrl" data-upload-mode="dataurl">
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
                    <label class="full-width">
                        Homepage hero image URL
                        <input type="text" inputmode="url" autocomplete="url" placeholder="Paste an image URL or upload from your device" data-site-settings-field="homeHeroImage" value="${escapeHtml(siteSettings.homeHeroImage || 'assets/images/cherry-heart-hero.jpg')}">
                    </label>
                    <label class="upload-label full-width">
                        Upload homepage hero image from device
                        <input type="file" accept="image/*" data-upload-field="homeHeroImage" data-upload-compress="hero-image">
                    </label>
                    <p class="owner-help-text" id="home-hero-upload-status" aria-live="polite">Phone camera photos and images are resized in your browser before saving. For best compatibility, choose JPEG, PNG, or WebP; larger files can be hosted and added by URL.</p>
                    <img class="owner-hero-image-preview" id="owner-home-hero-preview" src="${escapeHtml(siteSettings.homeHeroImage || 'assets/images/cherry-heart-hero.jpg')}" alt="Current homepage hero background preview">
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
        const heroImageField = panel.querySelector('[data-site-settings-field="homeHeroImage"]');
        heroImageField?.addEventListener('input', function () {
            const preview = panel.querySelector('#owner-home-hero-preview');
            if (preview && heroImageField.value.trim()) {
                preview.src = heroImageField.value.trim();
            }
        });
        panel.querySelectorAll('[data-page-edit-field]').forEach((field) => {
            field.addEventListener('input', function () {
                const selector = field.dataset.pageEditField;
                const property = field.dataset.pageEditProperty;
                const targetElement = document.querySelector(selector);
                if (!targetElement) return;
                if (property === 'text') setEditableText(targetElement, field.value);
                if (property === 'href' && targetElement.matches('a') && !/^\s*(javascript|data):/i.test(field.value)) targetElement.setAttribute('href', field.value);
                if (property === 'src' && targetElement.matches('img') && /^(https?:|\/|\.|data:image\/)/i.test(field.value)) targetElement.setAttribute('src', field.value);
                if (property === 'alt' && targetElement.matches('img')) targetElement.setAttribute('alt', field.value);
                if (property === 'placeholder' && targetElement.matches('input, textarea')) targetElement.setAttribute('placeholder', field.value);
            });
        });
        const logoImageField = panel.querySelector('[data-theme-field="logoImage"]');
        logoImageField?.addEventListener('input', function () {
            panel.querySelectorAll('.nav-logo img').forEach((image) => {
                if (logoImageField.value.trim()) image.src = logoImageField.value.trim();
            });
        });
        attachOwnerFieldInfo(panel);

        panel.querySelectorAll("button[data-action]").forEach((button) => {
            button.addEventListener("click", async function (event) {
                const target = event.currentTarget;
                const action = target.dataset.action;

                if (action === "open-page-editor-route") {
                    const route = panel.querySelector('[data-page-editor-route]')?.value || 'index.html';
                    if (/^(index|about|care|checkout|collections|contact|districts|materials|shop|tutorials)\.html$/.test(route)) {
                        window.location.href = route;
                    }
                    return;
                }

                if (action === "save-theme") {
                    const nextTheme = getTheme();
                    panel.querySelectorAll('[data-theme-field]').forEach((field) => {
                        const key = field.dataset.themeField;
                        if (field.type === 'checkbox') nextTheme[key] = field.checked;
                        else if (field.type === 'range' || field.type === 'number') nextTheme[key] = Number(field.value);
                        else nextTheme[key] = field.value.trim();
                    });
                    try {
                        const result = await saveTheme(nextTheme);
                        reportSaveOutcome(result, 'Theme');
                        if (result && result.persisted) applyTheme(result.data || nextTheme);
                    } catch (error) {
                        reportSaveOutcome({ persisted: false, live: false }, 'Theme');
                    }
                    return;
                }

                if (action === "save-page-edits") {
                    const nextSettings = getSiteSettings();
                    const pageKey = body.dataset.page || 'site';
                    const pageEdits = { ...(nextSettings.pageEdits || {}) };
                    const edits = {};
                    panel.querySelectorAll('[data-page-edit-field]').forEach((field) => {
                        const selector = field.dataset.pageEditField;
                        const property = field.dataset.pageEditProperty;
                        edits[selector] = { ...(edits[selector] || {}), [property]: field.value };
                    });
                    pageEdits[pageKey] = edits;
                    nextSettings.pageEdits = pageEdits;
                    try {
                        const result = await saveSiteSettings(nextSettings);
                        reportSaveOutcome(result, 'Page edits');
                        if (result && result.persisted) applyPageEdits();
                    } catch (error) {
                        reportSaveOutcome({ persisted: false, live: false }, 'Page edits');
                    }
                    return;
                }

                if (action === "save-site-settings") {
                    const nextSettings = getSiteSettings();
                    panel.querySelectorAll('[data-site-settings-field]').forEach((field) => {
                        const key = field.dataset.siteSettingsField;
                        nextSettings[key] = field.type === 'checkbox' ? field.checked : field.value.trim();
                    });
                    try {
                        const result = await saveSiteSettings(nextSettings);
                        reportSaveOutcome(result, 'Site controls');
                        if (result && result.persisted) {
                            applySiteSettings();
                            const heroStatus = document.getElementById('home-hero-upload-status');
                            if (heroStatus) {
                                heroStatus.textContent = result.live
                                    ? 'Hero image synced to the live site.'
                                    : 'Hero image saved on this browser; live sync is unavailable.';
                            }
                        }
                    } catch (error) {
                        reportSaveOutcome({ persisted: false, live: false }, 'Site controls');
                    }
                    return;
                }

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
                            navBackground: 'rgba(47, 19, 13, 0.94)',
                            navText: '#fff2d6',
                            navBorder: 'rgba(244, 215, 138, 0.38)',
                            logoImage: 'assets/logo.svg',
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
                    const existingDistricts = getDistricts();
                    const nextDistricts = Array.from(panel.querySelectorAll('[data-district-index]')).map((districtRow) => {
                        const original = existingDistricts[Number(districtRow.dataset.districtIndex)] || {};
                        const district = {};
                        districtRow.querySelectorAll('[data-district-field]').forEach((field) => {
                            const key = field.dataset.districtField;
                            const value = field.type === 'checkbox' ? field.checked : field.value;
                            district[key] = value;
                        });

                        const features = String(district.features || '').split(/\n/).map((item) => item.trim()).filter(Boolean);
                        const theme = {
                            ...(original.theme || {}),
                            backgroundStart: district.backgroundStart || '#0d1017',
                            backgroundMid: district.backgroundMid || '#1a1a2a',
                            backgroundEnd: district.backgroundEnd || '#43304f',
                            accent: district.accent || '#d7b6ff'
                        };

                        return {
                            id: String(district.id || 'district-' + Date.now()).trim(),
                            name: String(district.name || 'New district').trim(),
                            tagline: String(district.tagline || '').trim(),
                            description: String(district.description || '').trim(),
                            lore: String(district.lore || '').trim(),
                            extendedLore: String(district.extendedLore || '').trim(),
                            signatureProductIds: Array.from(districtRow.querySelectorAll('[data-signature-product-id]:checked')).map((checkbox) => checkbox.dataset.signatureProductId),
                            products: Array.isArray(original.products) ? original.products : [],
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
                    renderHomeCollectionShowcase();
                    renderCollectionsPage();
                    renderShopGrid();
                    return;
                }

                if (action === "save-collections") {
                    const existingCollections = getCollections();
                    const nextCollections = Array.from(panel.querySelectorAll('.owner-collection')).map((row, index) => {
                        const original = existingCollections.find((collection) => String(collection.id) === String(row.dataset.collectionId)) || existingCollections[index] || {};
                        const getField = (name) => row.querySelector(`[data-collection-field="${name}"]`)?.value.trim();
                        const image = getField('image') || original.image || 'assets/images/cherry-heart-hero.jpg';
                        return {
                            ...original,
                            id: getField('id') || original.id || `collection-${index + 1}`,
                            name: getField('name') || 'New collection',
                            description: getField('description') || '',
                            image,
                            images: [image],
                            items: Array.isArray(original.items) ? original.items : []
                        };
                    });
                    const result = await saveCollections(nextCollections);
                    reportSaveOutcome(result, 'Collections');
                    renderOwnerPanel();
                    renderHomeCollectionShowcase();
                    renderCollectionsPage();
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
                    const savedItems = [];
                    const nextCollections = getCollections().map((collection) => ({ ...collection, items: [] }));

                    panel.querySelectorAll('.product-owner-card[data-product-id]').forEach((itemRow) => {
                        const values = {};
                        itemRow.querySelectorAll('[data-product-field]').forEach((field) => {
                            values[field.dataset.productField] = field.type === 'checkbox' ? field.checked : field.value;
                        });

                        const materialsList = Array.from(itemRow.querySelectorAll('.material-row')).map((materialRow) => {
                            const name = materialRow.querySelector('[data-material-name]')?.value || 'Classic';
                            const available = materialRow.querySelector('[data-material-available]')?.checked !== false;
                            const rawStock = materialRow.querySelector('[data-material-stock]')?.value;
                            const stock = Number.isFinite(Number(rawStock)) ? Number(rawStock) : 999;
                            return { name: String(name).trim() || 'Classic', available: available && stock > 0, stock: Math.max(0, stock) };
                        }).filter((material) => material.name);

                        const item = {
                            id: String(values.id || itemRow.dataset.productId || `item-${Date.now()}`).trim(),
                            name: String(values.name || 'Untitled piece').trim(),
                            image: String(values.image || 'assets/images/cherry-heart-hero.jpg').trim(),
                            description: String(values.description || 'A handcrafted piece for the Sanctum.').trim(),
                            price: Number(values.price) || 0,
                            category: String(values.category || 'Other').trim() || 'Other',
                            districtId: String(values.districtId || '').trim(),
                            standalone: Boolean(values.standalone),
                            onSale: Boolean(values.onSale),
                            salePrice: Number(values.salePrice) || 0,
                            materials: normaliseMaterialList(materialsList.length ? materialsList : [{ name: 'Classic', available: true, stock: 999 }])
                        };
                        savedItems.push(item);

                        itemRow.querySelectorAll('[data-product-collection-id]:checked').forEach((checkbox) => {
                            const collection = nextCollections.find((entry) => String(entry.id) === String(checkbox.dataset.productCollectionId));
                            if (collection) collection.items.push(item);
                        });
                    });

                    const catalogResult = await saveCatalog(savedItems);
                    const collectionResult = await saveCollections(nextCollections);
                    reportSaveOutcome(catalogResult.live || collectionResult.live ? { persisted: true, live: true } : { persisted: true, live: false }, 'Products');
                    await syncDistrictProducts(savedItems);
                    renderCatalogGrid();
                    renderShopGrid();
                    renderDistrictShowcase();
                    renderDistrictPage();
                    renderOwnerPanel();
                    alert('Products saved and synced.');
                    return;
                }

                if (action === "add-product") {
                    const id = 'item-' + Date.now();
                    const catalog = getCatalog();
                    const newItem = {
                        id,
                        name: 'New piece',
                        image: 'assets/images/cherry-heart-hero.jpg',
                        description: 'Edit this description.',
                        price: 0,
                        category: 'Other',
                        standalone: true,
                        onSale: false,
                        salePrice: 0,
                        districtId: '',
                        materials: [{ name: 'Classic', available: true, stock: 999 }]
                    };
                    const result = await saveCatalog([...catalog, newItem]);
                    reportSaveOutcome(result, 'Products');
                    renderOwnerPanel();
                    renderCatalogGrid();
                    renderShopGrid();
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

    function shouldUseBackendApi() {
        const explicitApiBase = String(window.BLEEDLIGHT_API_BASE || '').trim();
        if (explicitApiBase) {
            return true;
        }

        const host = String(window.location.hostname || '').toLowerCase();
        return host === 'localhost' || host === '127.0.0.1' || host === '::1';
    }

    async function syncFromBackend() {
        if (!shouldUseBackendApi()) {
            return;
        }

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

            if (document.body.dataset.page === 'districts') renderDistrictPage();
            if (document.body.dataset.page === 'home') renderDistrictShowcase();
            applySiteSettings();
        } catch (error) {
            // Backend is optional for local-only previews.
        }
    }

    async function syncOrdersFromBackend() {
        if (!shouldUseBackendApi()) {
            return;
        }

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

    async function initialiseOwnerControls() {
        if (!await isOwnerLoggedIn()) return;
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

                formStatus.textContent = "Thank you — your message has been received. I’ll be in touch soon.";
                formStatus.style.color = "#f5d6e4";
                contactForm.reset();
            });
        }
    }

    function initialiseLanding() {
        if (sanctum) {
            sanctum.classList.add("show-sanctum");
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
            if (document.getElementById('owner-panel')) {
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
            await syncFromBackend();
            renderOwnerPanel();
            return;
        }
        if (await loginOwner()) {
            await syncFromBackend();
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

    function initialiseSanctumOmen() {
        if (body.dataset.page === 'owner' || document.getElementById('sanctum-omen')) return;
        const fortunes = {
            'opaline-district': 'A change in perspective will reveal a light you had not noticed. Let your next chapter take an unexpected shape.',
            'ember-quarter': 'A small act of devotion will warm the days ahead. Keep close what makes you feel at home.',
            'lucent-vault': 'Clarity is gathering around a choice you have been weighing. Trust the detail that feels true.',
            'nocturne-atelier': 'The quiet hours are holding an answer for you. Let mystery become a source of strength.',
            'verdant-reliquary': 'Something you have patiently tended is ready to grow. Give yourself permission to unfold in your own time.',
            'glasswork-crown': 'A new angle will make an old possibility shine. Follow the glimmer that catches your attention.',
            'celestial-forge': 'Your path is coming into alignment. Carry your light boldly into what comes next.',
            'crimson-archive': 'A cherished memory has wisdom for the present. Let what you love guide your next step.',
            'astral-coast': 'The tide is turning toward a fresh horizon. Move with it, and leave room for wonder.'
        };
        const trigger = document.createElement('button');
        trigger.id = 'sanctum-omen';
        trigger.className = 'omen-trigger';
        trigger.type = 'button';
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.innerHTML = '<span class="omen-moon"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22.8 3.8A12 12 0 1 0 28.2 23 11 11 0 0 1 22.8 3.8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m24 7v4m-2-2h4M8 8v3m-1.5-1.5h3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></span><span class="omen-label">Sanctum Omen</span>';
        const dialog = document.createElement('dialog');
        dialog.className = 'omen-dialog';
        dialog.setAttribute('aria-labelledby', 'omen-dialog-title');
        dialog.innerHTML = '<div class="omen-dialog-inner"><button type="button" class="omen-close" aria-label="Close omen">×</button><p class="omen-eyebrow">A whisper from within</p><h2 id="omen-dialog-title">Messages from the Sanctum</h2><div class="omen-divider" aria-hidden="true">✦</div><p class="omen-district"></p><p class="omen-fortune"></p><div class="omen-actions"><a class="omen-district-link">Enter this district <span aria-hidden="true">↗</span></a><button type="button" class="omen-again">Reveal another</button></div></div>';
        body.append(trigger, dialog);
        const reveal = () => {
            const districts = getDistricts().filter((district) => district.active && fortunes[district.id]);
            const link = dialog.querySelector('.omen-district-link');
            link.hidden = !districts.length;
            if (!districts.length) {
                dialog.querySelector('.omen-district').textContent = 'The Sanctum';
                dialog.querySelector('.omen-fortune').textContent = 'No district messages are available right now.';
                return;
            }
            const district = districts[Math.floor(Math.random() * districts.length)];
            const theme = district.theme || {};
            dialog.style.setProperty('--omen-accent', theme.accent || district.accent || '#e9ca8d');
            dialog.style.setProperty('--omen-ground', theme.backgroundMid || '#251720');
            dialog.querySelector('.omen-district').textContent = district.name;
            dialog.querySelector('.omen-fortune').textContent = fortunes[district.id];
            link.href = `districts.html?id=${encodeURIComponent(district.id)}`;
        };
        trigger.addEventListener('click', () => {
            reveal();
            if (typeof dialog.showModal === 'function') dialog.showModal();
            else dialog.setAttribute('open', '');
        });
        dialog.querySelector('.omen-close').addEventListener('click', () => {
            if (typeof dialog.close === 'function') dialog.close();
            else dialog.removeAttribute('open');
            trigger.focus();
        });
        dialog.querySelector('.omen-again').addEventListener('click', reveal);
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) dialog.close();
        });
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
        renderHomeCollectionShowcase();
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

    applyPageEdits();
    initialiseSanctumOmen();

    async function syncDistrictProducts(items) {
        const districts = getDistricts();
        const nextDistricts = districts.map((district) => ({
            ...district,
            products: (Array.isArray(items) ? items : []).filter((item) => String(item.districtId || '') === String(district.id))
        }));
        return await saveDistricts(nextDistricts);
    }
})();