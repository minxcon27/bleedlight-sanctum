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

    function saveCollections(collections) {
        if (window.BleedlightData && window.BleedlightData.saveCollections) {
            return window.BleedlightData.saveCollections(collections);
        }

        return collections;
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

    function renderCollectionsPage() {
        const grid = document.querySelector("#collection-grid[data-catalog='collections']");
        const detail = document.getElementById("collection-detail");

        if (!grid) {
            return;
        }

        const collections = getCollections();
        grid.innerHTML = collections.map((collection) => {
            const firstImage = Array.isArray(collection.items) && collection.items[0] ? collection.items[0].image : 'assets/images/placeholder.jpg';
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
            return `
                <article class="collection-detail-item">
                    <div class="shop-image">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} jewelry">
                        ${protectedLabel}
                    </div>
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="material-picker">
                        Material options: ${escapeHtml(materialOptions)}
                    </div>
                    <div class="shop-meta">
                        <strong>${formatPrice(item.price)}</strong>
                        <button type="button" class="buy-button" data-item-id="${escapeHtml(item.id)}">Add to cart</button>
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
    }

    function renderCatalogGrid() {
        const grid = document.querySelector("#catalog-grid[data-catalog='standard']");

        if (!grid) {
            return;
        }

        const items = getCatalog();
        grid.innerHTML = items.map((item) => {
            const protectedLabel = item.isProtected ? '<span class="concept-protection">Protected</span>' : '';
            return `
                <article class="collection-card" data-id="${escapeHtml(item.id)}">
                    <div class="collection-image">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} jewelry">
                        ${protectedLabel}
                    </div>
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="card-meta">
                        <span>${formatPrice(item.price)}</span>
                        <a href="collections.html" class="card-link">View collection</a>
                    </div>
                </article>
            `;
        }).join("");
    }

    function renderShopGrid() {
        const grid = document.querySelector("#shop-grid[data-catalog='shop']");

        if (!grid) {
            return;
        }

        const items = getCatalog();
        grid.innerHTML = items.map((item) => {
            const materialOptions = getMaterialOptions(item);
            const validOptions = materialOptions.filter((option) => option.available);
            const optionsMarkup = validOptions.length
                ? validOptions.map((option) => `<option value="${escapeHtml(option.name)}">${escapeHtml(option.name)}</option>`).join("")
                : '<option value="Classic">Classic</option>';
            const protectedLabel = item.isProtected ? '<span class="concept-protection">Protected concept</span>' : '';

            return `
                <article class="shop-card">
                    <div class="shop-image">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} jewelry">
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
                            <button type="button" class="buy-button" data-item-id="${escapeHtml(item.id)}">Add to cart</button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll(".buy-button").forEach((button) => {
            button.addEventListener("click", function () {
                const card = button.closest(".shop-card");
                const materialSelect = card ? card.querySelector(".material-select") : null;
                const materialChoice = materialSelect ? materialSelect.value : 'Classic';
                addToCart(button.dataset.itemId, materialChoice);
            });
        });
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
                <button type="button" class="owner-close" data-action="close-owner">Close</button>
            </div>

            <div class="owner-layout">
                <div class="owner-section">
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

                <div class="owner-section">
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

                <div class="owner-section">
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
                            Text
                            <input type="color" data-theme-field="text" value="${escapeHtml(theme.text || '#f9f2e8')}">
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

                <div class="owner-section">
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

        panel.querySelectorAll("button[data-action]").forEach((button) => {
            button.addEventListener("click", function (event) {
                const target = event.currentTarget;
                const action = target.dataset.action;

                if (action === "close-owner") {
                    panel.classList.remove("is-open");
                    return;
                }

                if (action === "delete-order") {
                    const orderId = target.dataset.orderId;
                    const nextOrders = getOrders().filter((order) => String(order.id) !== String(orderId));
                    saveOrders(nextOrders);
                    renderOwnerPanel();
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

                    const savedTheme = saveTheme(nextTheme);
                    applyTheme(savedTheme);
                    alert('Theme updated.');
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

    function initialiseOwnerControls() {
        if (document.getElementById("owner-trigger")) {
            return;
        }

        const ownerTrigger = document.createElement("button");
        ownerTrigger.type = "button";
        ownerTrigger.id = "owner-trigger";
        ownerTrigger.textContent = "Owner tools";
        ownerTrigger.className = "owner-trigger";
        document.body.appendChild(ownerTrigger);

        ownerTrigger.addEventListener("click", function () {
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
        });
    }

    function initialiseNav() {
        if (navToggle && navMenu) {
            const updateNavState = function () {
                const isOpen = body.classList.contains("nav-open");
                if (window.innerWidth <= 840) {
                    navMenu.style.transform = isOpen ? "translateX(0)" : "translateX(-105%)";
                } else {
                    navMenu.style.transform = "none";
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

                formStatus.textContent = "Thank you — your message has been received. I’ll be in touch soon.";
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

    syncFromBackend();
    syncOrdersFromBackend();
    applyTheme(getTheme());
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
})();