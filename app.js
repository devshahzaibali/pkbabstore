// Product Data (Bags)
const products = [
    // School Bags
    { id: 1, name: "Classic School Backpack", price: 1200, originalPrice: 1500, image: "bags/school/s1.jpeg", rating: 4.5, category: "School Bag" },
    { id: 2, name: "Waterproof School Bag", price: 1350, originalPrice: 1600, image: "bags/school/s2.jpeg", rating: 4.3, category: "School Bag" },
    { id: 3, name: "Trendy School Backpack", price: 1300, originalPrice: 1550, image: "bags/school/s3.jpeg", rating: 4.6, category: "School Bag" },
    { id: 4, name: "Modern School Bag", price: 1250, originalPrice: 1500, image: "bags/school/s4.jpeg", rating: 4.2, category: "School Bag" },
    { id: 5, name: "Premium School Backpack", price: 1400, originalPrice: 1700, image: "bags/school/s5.jpeg", rating: 4.7, category: "School Bag" },
    { id: 6, name: "Sporty School Bag", price: 1280, originalPrice: 1550, image: "bags/school/s6.jpeg", rating: 4.4, category: "School Bag" },
    
    // College Bags
    { id: 7, name: "Trendy College Backpack", price: 1450, originalPrice: 1750, image: "bags/college/c1.jpeg", rating: 4.6, category: "College Bag" },
    { id: 8, name: "Minimal College Daypack", price: 1320, originalPrice: 1600, image: "bags/college/c2.jpeg", rating: 4.2, category: "College Bag" },
    { id: 9, name: "Stylish College Bag", price: 1480, originalPrice: 1800, image: "bags/college/c3.jpeg", rating: 4.5, category: "College Bag" },
    { id: 10, name: "Urban College Backpack", price: 1380, originalPrice: 1650, image: "bags/college/c4.jpeg", rating: 4.3, category: "College Bag" },
    
    // University Bags
    { id: 11, name: "University Multi-Compartment", price: 1500, originalPrice: 1850, image: "bags/uni/u1.jpeg", rating: 4.7, category: "University Bag" },
    { id: 12, name: "Ergonomic University Backpack", price: 1500, originalPrice: 1900, image: "bags/uni/u2.jpg", rating: 4.4, category: "University Bag" },
    { id: 13, name: "Professional University Bag", price: 1450, originalPrice: 1750, image: "bags/uni/u3.jpg", rating: 4.6, category: "University Bag" },
    
    // Laptop Bags
    { id: 14, name: "Slim Laptop Bag 15\"", price: 1500, originalPrice: 2000, image: "bags/laptop/L1.jpg", rating: 4.8, category: "Laptop Bag" },
    { id: 15, name: "Executive Laptop Backpack", price: 1500, originalPrice: 2200, image: "bags/laptop/L2.jpg", rating: 4.6, category: "Laptop Bag" },
    { id: 16, name: "Business Laptop Bag", price: 1500, originalPrice: 2100, image: "bags/laptop/L3.jpg", rating: 4.5, category: "Laptop Bag" },
    { id: 17, name: "Premium Laptop Backpack", price: 1500, originalPrice: 2300, image: "bags/laptop/L4.jpg", rating: 4.7, category: "Laptop Bag" },
    
    // Travel Bags (using some laptop bags as travel bags for variety)
    { id: 18, name: "Carry-on Travel Bag", price: 1500, originalPrice: 2100, image: "bags/laptop/L1.jpg", rating: 4.5, category: "Travel Bag" },
    { id: 19, name: "Large Duffel Travel", price: 1500, originalPrice: 2300, image: "bags/laptop/L2.jpg", rating: 4.3, category: "Travel Bag" }
];

// Cart Data
let cart = [];
let cartTotal = 0;

// DOM Elements
const productsContainer = document.getElementById('products-container');
const categoryProductsContainer = document.getElementById('category-products');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.querySelector('.cart-count');
const cartIcon = document.querySelector('.cart-icon');
const cartSidebar = document.querySelector('.cart-sidebar');
const closeCartButton = document.querySelector('.close-cart');
const overlay = document.querySelector('.overlay');
const mobileMenuButton = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('nav');
// Sections no longer toggled; single long page
const sortSelect = document.getElementById('sort-select');
const productSearch = document.getElementById('product-search');
const searchInput = document.getElementById('search-input');
const categoryButtons = document.getElementById('category-buttons');

// Initialize the app
function init() {
    loadCartFromStorage();
    renderProducts(productsContainer, products);
    renderProducts(categoryProductsContainer, products);
    setupEventListeners();
    updateCartUI();
    // build moving carousel
    buildCarousel();
}

// Render products to a container
function renderProducts(container, list) {
    if (!container) return;
    container.innerHTML = '';
    list.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product-card');
        const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        productElement.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
                <div class="discount-badge">-${discountPercentage}%</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-pricing">
                    <div class="product-price">Rs. ${product.price.toLocaleString()}</div>
                    <div class="product-original-price">Rs. ${product.originalPrice.toLocaleString()}</div>
                </div>
                <div class="product-rating">${generateStarRating(product.rating)}</div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>`;
        container.appendChild(productElement);
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
    if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}

// Event listeners
function setupEventListeners() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
        if (e.target.classList.contains('qty-btn')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const action = e.target.getAttribute('data-action');
            updateQuantity(productId, action === 'inc' ? 1 : -1);
        }
        // data-route no longer needed
    });

    cartIcon.addEventListener('click', toggleCart);
    closeCartButton.addEventListener('click', toggleCart);
    overlay.addEventListener('click', function() {
        // Close both cart and mobile nav when overlay is clicked
        cartSidebar.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
    });

    mobileMenuButton.addEventListener('click', function(e) {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        // Close cart if it's open
        if (cartSidebar.classList.contains('active')) {
            cartSidebar.classList.remove('active');
        }
    });

    if (sortSelect) sortSelect.addEventListener('change', applyProductSortAndSearch);
    if (productSearch) productSearch.addEventListener('input', applyProductSortAndSearch);

    if (categoryButtons) {
        categoryButtons.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            document.querySelectorAll('#category-buttons .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCategories();
        });
    }
    if (searchInput) searchInput.addEventListener('input', filterCategories);

    // no hash routing
}

function applyProductSortAndSearch() {
    let list = [...products];
    const q = (productSearch?.value || '').toLowerCase();
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q));
    switch (sortSelect?.value) {
        case 'price-asc': list.sort((a,b) => a.price - b.price); break;
        case 'price-desc': list.sort((a,b) => b.price - a.price); break;
        case 'rating-desc': list.sort((a,b) => b.rating - a.rating); break;
        default: break;
    }
    renderProducts(productsContainer, list);
}

function filterCategories() {
    const activeBtn = document.querySelector('#category-buttons .filter-btn.active');
    const cat = activeBtn ? activeBtn.getAttribute('data-category') : 'all';
    const q = (searchInput?.value || '').toLowerCase();
    let list = products.filter(p => cat === 'all' ? true : p.category === cat);
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q));
    renderProducts(categoryProductsContainer, list);
}

// Cart operations
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    updateCartUI();
    showAddedToCartMessage(product.name);
    saveCartToStorage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const el = document.createElement('div');
            el.classList.add('cart-item');
            el.innerHTML = `
                <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">Rs. ${item.price.toLocaleString()} x ${item.quantity}</div>
                    <div class="qty-controls">
                        <button class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="cart-item-remove remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></div>`;
            cartItemsContainer.appendChild(el);
        });
    }
    cartTotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
    cartTotalElement.textContent = cartTotal.toLocaleString();
    const totalItems = cart.reduce((c, i) => c + i.quantity, 0);
    cartCountElement.textContent = totalItems;
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    // Close mobile nav if it's open
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
}

// Simple SPA Router
// removed router; still close overlays on navigation clicks handled elsewhere

// Moving carousel
function buildCarousel() {
    const track = document.getElementById('bag-track');
    if (!track) return;
    const items = products.slice(0, 8);
    const renderItem = (p) => {
        const d = document.createElement('div');
        d.className = 'carousel-item';
        d.innerHTML = `<img src="${p.image}" alt="${p.name}"><div class="info"><div class="title">${p.name}</div><div class="price">Rs. ${p.price.toLocaleString()}</div></div>`;
        return d;
    };
    items.forEach(p => track.appendChild(renderItem(p)));
    items.forEach(p => track.appendChild(renderItem(p)));

    let index = 0;
    let widthCache = 0;
    const step = () => {
        const first = track.children[index % track.children.length];
        if (!first) return;
        const moveBy = (first.getBoundingClientRect().width + 16) || 216;
        widthCache += moveBy;
        track.style.transform = `translateX(-${widthCache}px)`;
        index++;
        if (index >= items.length) {
            setTimeout(() => {
                track.style.transition = 'none';
                widthCache = 0;
                track.style.transform = 'translateX(0)';
                index = 0;
                void track.offsetWidth;
                track.style.transition = '';
            }, 20);
        }
    };
    track.style.transition = 'transform 0.4s ease';
    setInterval(step, 800);
}

// Storage
function saveCartToStorage() {
    try { localStorage.setItem('pbs_cart', JSON.stringify(cart)); } catch (e) {}
}
function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem('pbs_cart');
        if (raw) cart = JSON.parse(raw) || [];
    } catch (e) { cart = []; }
}

// Order form submission
const orderForm = document.getElementById('order-form');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Your cart is empty. Please add items before placing an order.');
            window.location.hash = '#products';
            return;
        }
        const name = document.getElementById('customer-name').value.trim();
        const phone = document.getElementById('customer-phone').value.trim();
        const email = document.getElementById('customer-email').value.trim();
        const address = document.getElementById('customer-address').value.trim();
        const city = document.getElementById('customer-city').value.trim();
        const paymentMethod = document.getElementById('payment-method').value;
        if (!name || !phone || !email || !address || !city || !paymentMethod) {
            alert('Please fill all required fields.');
            return;
        }
        document.getElementById('order-message').style.display = 'block';
        cart = [];
        saveCartToStorage();
        updateCartUI();
        if (paymentMethod !== 'cod') window.location.hash = '#payment';
        else window.location.hash = '#home';
        orderForm.reset();
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', init);


