/**
 * SKIN CARE BD - Static E-Commerce Engine
 */

// --- Static Data ---
const PRODUCTS = [
    {
        id: 1,
        name: "I'M FROM BLACK RICE TONER 30ML MINI",
        brand: "I'M FROM",
        price: 800,
        originalPrice: 1025,
        discount: 22,
        rating: 5,
        image: "product_toner_rice_1770801781043.png",
        inStock: true,
        category: "toner",
        isNewArrival: false,
        description: "Small bottle, big impact. This black rice toner provides instant hydration and preps skin for the next steps in your routine. Perfect for travel or testing."
    },
    {
        id: 2,
        name: "I'M FROM BLACK RICE TONER 150ML",
        brand: "I'M FROM",
        price: 1900,
        originalPrice: 2500,
        discount: 24,
        rating: 5,
        image: "product_toner_rice_1770801781043.png",
        inStock: true,
        category: "toner",
        isNewArrival: false,
        description: "Our signature black rice toner in a generous 150ml size. Infused with fermented black rice to deliver powerful antioxidants and improve skin texture."
    },
    {
        id: 3,
        name: "HEIMISH RX HYALURONIC ACID RICH WHIPPED CREAM 50ML",
        brand: "HEIMISH",
        price: 1700,
        originalPrice: 2100,
        discount: 19,
        rating: 4,
        image: "product_cream_moisturizer_1770801818408.png",
        inStock: true,
        category: "cream",
        isNewArrival: false,
        description: "A lightweight yet deeply nourishing moisturizer. The whipped texture sinks in instantly, leaving skin plump, dewy, and perfectly prepped for makeup."
    },
    {
        id: 4,
        name: "HEIMISH RX MULTI VITAMIN GLOW SERUM 35ML",
        brand: "HEIMISH",
        price: 1500,
        originalPrice: 1700,
        discount: 12,
        rating: 5,
        image: "product_serum_hyaluronic_1770801802561.png",
        inStock: true,
        category: "serum",
        isNewArrival: false,
        description: "A multi-corrective serum packed with vitamins and antioxidants. Targets dark spots, uneven skin tone, and dullness for a radiant, lit-from-within glow."
    },
    {
        id: 5,
        name: "[HEIMISH] RX HYALURONIC ACID 2% HYDRATING SERUM 35ML",
        brand: "HEIMISH",
        price: 1500,
        originalPrice: 1700,
        discount: 0,
        rating: 4,
        image: "product_serum_hyaluronic_1770801802561.png",
        inStock: false,
        category: "serum",
        isNewArrival: false,
        description: "Intense hydration and skin-soothing benefits in one bottle. 2% Hyaluronic Acid locks in moisture while Centella extract calms sensitive or irritated skin."
    },
    {
        id: 6,
        name: "3W CLINIC INTENSIVE GREEN TEA SUNBLOCK CREAM SPF 50+ 70ML",
        brand: "3W CLINIC",
        price: 500,
        originalPrice: 800,
        discount: 37,
        rating: 5,
        image: "product_sunscreen_green_1770801838197.png",
        inStock: true,
        category: "sunscreen",
        isNewArrival: false,
        description: "Broad-spectrum protection without the white cast. Enriched with Green Tea extract to soothe and protect against environmental stressors while providing a non-greasy finish."
    },
    {
        id: 7,
        name: "DEAR KLAIRS SUPPLE PREPARATION FACIAL TONER 180ML",
        brand: "DEAR KLAIRS",
        price: 1800,
        originalPrice: 2200,
        discount: 18,
        rating: 5,
        image: "product_toner_rice_1770801781043.png",
        inStock: true,
        category: "toner",
        isNewArrival: true,
        description: "A cult-favorite toner for sensitive skin. Non-irritating, pH-balanced formula deeply hydrates and preps skin to better absorb subsequent products."
    },
    {
        id: 8,
        name: "BY WISHTREND PURE VITAMIN C 21.5% ADVANCED SERUM 30ML",
        brand: "BY WISHTREND",
        price: 2100,
        originalPrice: 2600,
        discount: 19,
        rating: 5,
        image: "product_serum_hyaluronic_1770801802561.png",
        inStock: true,
        category: "serum",
        isNewArrival: true,
        description: "Highly concentrated pure Vitamin C. This advanced formula effectively brightens, fades acne scars, and protects against signs of aging."
    },
    {
        id: 9,
        name: "BONAJOUR GREEN TEA WATER BOMB 100ML",
        brand: "BONAJOUR",
        price: 1200,
        originalPrice: 1500,
        discount: 20,
        rating: 4,
        image: "product_cream_moisturizer_1770801818408.png",
        inStock: true,
        category: "cream",
        isNewArrival: true,
        description: "The ultimate hydration bomb. This non-sticky cream is packed with Green Tea water to refresh skin and keep it hydrated for over 72 hours."
    },
    {
        id: 10,
        name: "COSRX ADVANCED SNAIL 96 MUCIN POWER ESSENCE 100ML",
        brand: "COSRX",
        price: 1600,
        originalPrice: 2000,
        discount: 20,
        rating: 5,
        image: "product_serum_hyaluronic_1770801802561.png",
        inStock: true,
        category: "essence",
        isNewArrival: true,
        description: "Regenerate and revitalize your skin with this high-concentration snail mucin essence. It improves skin elasticity and provides long-lasting hydration."
    }
];

// --- UI Logic ---

document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.getElementById('products-grid');
    const newArrivalsGrid = document.getElementById('new-arrivals-grid');
    const brandTabs = document.querySelectorAll('.brand-tab');
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const filterSelect = document.getElementById('filter-select');

    // Product Modal Elements
    const productModal = document.getElementById('product-modal');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalBrand = document.getElementById('modal-brand');
    const modalDescription = document.getElementById('modal-description');
    const modalRating = document.getElementById('modal-rating');
    const modalOriginalPrice = document.getElementById('modal-original-price');
    const modalCurrentPrice = document.getElementById('modal-current-price');
    const modalAddBtn = document.getElementById('modal-add-btn');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalOverlaySource = document.getElementById('modal-overlay');
    const searchInput = document.getElementById('search-input');
    const cartIcon = document.getElementById('cart-icon');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');

    let currentProducts = [...PRODUCTS];
    let activeBrand = 'all';
    let searchQuery = '';
    let cart = [];

    const normalizeBrand = (brand) => brand.toLowerCase().replace(/[']+/g, '').replace(/[\s]+/g, '-');

    // Initial Render
    renderProducts(PRODUCTS, productsGrid);
    renderProducts(PRODUCTS.filter(p => p.isNewArrival), newArrivalsGrid);

    // Brand Filtering
    brandTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            brandTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            activeBrand = tab.getAttribute('data-brand');
            updateSelection();
        });
    });

    // Sorting/Filtering
    filterSelect.addEventListener('change', () => {
        updateSelection();
    });

    // Search Filtering
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        updateSelection();
    });

    function updateSelection() {
        // Toggle New Arrivals visibility
        const newArrivalsSection = document.getElementById('new-arrivals');
        if (activeBrand !== 'all' || searchQuery !== '') {
            if (newArrivalsSection) newArrivalsSection.style.display = 'none';
        } else {
            if (newArrivalsSection) newArrivalsSection.style.display = 'block';
        }

        let filtered = activeBrand === 'all'
            ? [...PRODUCTS]
            : PRODUCTS.filter(p => normalizeBrand(p.brand) === activeBrand);

        // Apply Search Filter
        if (searchQuery) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery) ||
                p.brand.toLowerCase().includes(searchQuery) ||
                (p.description && p.description.toLowerCase().includes(searchQuery))
            );
        }

        switch (filterSelect.value) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'discount':
                filtered.sort((a, b) => b.discount - a.discount);
                break;
        }

        renderProducts(filtered, productsGrid);
    }

    // Render Function
    function renderProducts(productList, container) {
        if (!container) return;

        container.innerHTML = productList.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image-wrapper">
                    ${product.discount > 0 ? `<span class="badge badge-discount">-${product.discount}%</span>` : ''}
                    ${!product.inStock ? `<span class="badge badge-sold">SOLD OUT</span>` : ''}
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x300?text=SkincareProduct'">
                </div>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-rating">
                        ${Array(5).fill(0).map((_, i) => `<span class="${i < product.rating ? '★' : '☆'}">★</span>`).join('')}
                    </div>
                    <div class="product-price">
                        ${product.discount > 0 ? `<span class="original-price">৳${product.originalPrice.toLocaleString()}</span>` : ''}
                        <span class="current-price">৳${product.price.toLocaleString()}</span>
                    </div>
                    <button class="add-to-cart" ${!product.inStock ? 'disabled' : ''}>
                        ${product.inStock ? 'Add to cart' : 'Out of stock'}
                    </button>
                </div>
            </div>
        `).join('');

        // Re-attach cart event listeners
        const addBtns = container.querySelectorAll('.add-to-cart');
        addBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent product detail modal from opening
                const card = e.target.closest('.product-card');
                const id = card.getAttribute('data-id');
                addToCart(id);
            });
        });

        // Add Product Detail Reveal
        const imageWrappers = container.querySelectorAll('.product-image-wrapper');
        imageWrappers.forEach(wrapper => {
            wrapper.addEventListener('click', () => {
                const card = wrapper.closest('.product-card');
                const id = card.getAttribute('data-id');
                openProductModal(id);
            });
        });
    }

    // Modal Logic
    function openProductModal(id) {
        const product = PRODUCTS.find(p => p.id == id);
        if (!product) return;

        modalImage.src = product.image;
        modalName.textContent = product.name;
        modalBrand.textContent = product.brand;
        modalDescription.textContent = product.description || "No description available for this product yet.";
        modalRating.innerHTML = Array(5).fill(0).map((_, i) => `<span class="${i < product.rating ? '★' : '☆'}">★</span>`).join('');

        if (product.discount > 0) {
            modalOriginalPrice.textContent = `৳${product.originalPrice.toLocaleString()}`;
            modalOriginalPrice.style.display = 'inline';
        } else {
            modalOriginalPrice.style.display = 'none';
        }

        modalCurrentPrice.textContent = `৳${product.price.toLocaleString()}`;

        modalAddBtn.disabled = !product.inStock;
        modalAddBtn.textContent = product.inStock ? 'Add to cart' : 'Out of stock';

        // Re-attach cart listener for modal button
        modalAddBtn.onclick = () => addToCart(product.id);

        productModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scroll
    }

    function closeProductModal() {
        productModal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    }

    modalCloseBtn?.addEventListener('click', closeProductModal);
    modalOverlaySource?.addEventListener('click', closeProductModal);

    // Cart Drawer UI Toggles
    cartIcon?.addEventListener('click', (e) => {
        e.preventDefault();
        cartDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        if (!productModal.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    };

    cartClose?.addEventListener('click', closeCart);
    cartOverlay?.addEventListener('click', closeCart);

    // Cart Logic
    function addToCart(id) {
        const product = PRODUCTS.find(p => p.id == id);
        if (!product || !product.inStock) return;

        const existingItem = cart.find(item => item.product.id == id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ product, quantity: 1 });
        }

        updateCartUI();
        cartDrawer.classList.add('active'); // Open cart on add
        document.body.style.overflow = 'hidden';
    }

    function updateQuantity(id, change) {
        const item = cart.find(item => item.product.id == id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCartUI();
            }
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.product.id != id);
        updateCartUI();
    }

    function updateCartUI() {
        // Update header totals
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        const totalPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

        document.getElementById('cart-total').textContent = totalPrice.toLocaleString();
        document.getElementById('cart-count').textContent = totalItems;
        document.getElementById('cart-item-count').textContent = totalItems;
        document.getElementById('cart-subtotal-amount').textContent = `৳${totalPrice.toLocaleString()}`;

        // Render cart items
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.product.image}" alt="${item.product.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.product.name}</div>
                    <div class="cart-item-price">৳${item.product.price.toLocaleString()}</div>
                    <div class="cart-item-controls">
                        <div class="quantity-btns">
                            <button class="q-btn minus" onclick="event.stopPropagation(); updateQuantity(${item.product.id}, -1)">-</button>
                            <span class="q-val">${item.quantity}</span>
                            <button class="q-btn plus" onclick="event.stopPropagation(); updateQuantity(${item.product.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="event.stopPropagation(); removeFromCart(${item.product.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Make functions globally available for inline onclick handlers
    window.updateQuantity = updateQuantity;
    window.removeFromCart = removeFromCart;

    // Toggle Mobile Menu
    menuToggle?.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.classList.add('menu-open');
    });

    menuClose?.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    });

    // Simple Slider Auto-scroll Simulation
    let currentSlide = 0;
    const indicators = document.querySelectorAll('.indicator');
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i === currentSlide);
        });
    }, 5000);
});