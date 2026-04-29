/* ========================================
   ShopEasy - Product Catalog JavaScript
   ======================================== */

// Global Variables
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// DOM Elements - Lazy loaded
function getProductsContainer() { return document.getElementById('products'); }
function getLoadingElement() { return document.getElementById('loading'); }
function getErrorElement() { return document.getElementById('error'); }
function getEmptyElement() { return document.getElementById('empty'); }
function getResultsCountElement() { return document.getElementById('resultsCount'); }
function getPaginationElement() { return document.getElementById('pagination'); }
function getSearchInput() { return document.getElementById('search'); }
function getCategorySelect() { return document.getElementById('category'); }
function getSortSelect() { return document.getElementById('sort'); }

// ========================================
// Initialization
// ========================================

// Initialize immediately when script loads
updateCartCount();
if (document.getElementById('products')) {
  loadProducts();
}

// ========================================
// Product Loading
// ========================================

function loadProducts() {
  showLoading();
  
  // Use embedded fallback data directly (works without a server)
  loadFallbackProducts();
}

function loadFallbackProducts() {
  // Embedded fallback data (all 24 products)
  allProducts = [
    { id: 1, name: "Wireless Bluetooth Headphones", price: 2499, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals." },
    { id: 2, name: "Smart Fitness Watch", price: 3999, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", description: "Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Water-resistant up to 50 meters." },
    { id: 3, name: "Men's Classic Cotton Shirt", price: 1299, category: "fashion", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", description: "Premium cotton shirt with perfect fit and finish. Machine washable, wrinkle-resistant fabric. Available in multiple colors." },
    { id: 4, name: "Running Sports Shoes", price: 3499, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Lightweight running shoes with advanced cushioning technology. Breathable mesh upper for maximum comfort during workouts." },
    { id: 5, name: "Portable Bluetooth Speaker", price: 1999, category: "electronics", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", description: "Compact waterproof speaker with powerful 360° sound. 12-hour battery life with USB-C charging. Perfect for outdoor adventures." },
    { id: 6, name: "Leather Wallet", price: 899, category: "fashion", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", description: "Genuine leather wallet with RFID protection. Multiple card slots and bill compartments. Slim design that fits in any pocket." },
    { id: 7, name: "Wireless Gaming Mouse", price: 1799, category: "electronics", image: "https://images.unsplash.com/photo-1527864550417-7fd91d51a437?w=400", description: "High-precision gaming mouse with 16000 DPI sensor. Programmable buttons and customizable RGB lighting. 70-hour battery life." },
    { id: 8, name: "Denim Jacket", price: 2499, category: "fashion", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400", description: "Classic denim jacket with modern fit. Premium quality wash and distressed details. Perfect for casual outings." },
    { id: 9, name: "USB-C Hub Adapter", price: 1499, category: "electronics", image: "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400", description: "7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and power delivery. Compact aluminum design for easy portability." },
    { id: 10, name: "Sunglasses", price: 999, category: "fashion", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", description: "UV400 protection sunglasses with polarized lenses. Lightweight frame with spring hinges for comfortable fit." },
    { id: 11, name: "Tablet Stand", price: 799, category: "electronics", image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400", description: "Adjustable tablet stand with 360° rotation. Aluminum construction with non-slip base. Perfect for watching movies or video calls." },
    { id: 12, name: "Casual T-Shirt Pack", price: 999, category: "fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Pack of 3 premium cotton t-shirts. Comfortable fit with reinforced collar. Machine washable and shrink-resistant." },
    { id: 13, name: "Wireless Charger", price: 899, category: "electronics", image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400", description: "Fast wireless charging pad with 15W output. LED indicator and foreign object detection. Compatible with all Qi-enabled devices." },
    { id: 14, name: "Formal Trousers", price: 1899, category: "fashion", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", description: "Slim fit formal trousers with perfect crease. Wrinkle-resistant fabric with stretch comfort. Ideal for office wear." },
    { id: 15, name: "Mechanical Keyboard", price: 4999, category: "electronics", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400", description: "RGB mechanical keyboard with Cherry MX switches. Programmable macros and dedicated media keys. Aircraft-grade aluminum frame." },
    { id: 16, name: "Backpack", price: 1599, category: "fashion", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Stylish backpack with laptop compartment. Water-resistant material with USB charging port. Multiple organizational pockets." },
    { id: 17, name: "Webcam HD", price: 2999, category: "electronics", image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400", description: "Full HD webcam with autofocus and noise-canceling microphone. Plug and play with universal compatibility. Great for video calls." },
    { id: 18, name: "Sneakers", price: 2799, category: "fashion", image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400", description: "Comfortable sneakers with memory foam insole. Breathable mesh upper with stylish design. Perfect for daily wear." },
    { id: 19, name: "Power Bank 20000mAh", price: 1299, category: "electronics", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400", description: "High-capacity power bank with 20000mAh. Dual USB output with fast charging support. LED indicator and compact design." },
    { id: 20, name: "Belt", price: 599, category: "fashion", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Genuine leather belt with classic buckle. Adjustable size with precision holes. Perfect complement to formal wear." },
    { id: 21, name: "Smart LED Bulb", price: 499, category: "electronics", image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400", description: "WiFi smart bulb with 16 million colors. Voice control compatible with Alexa and Google Assistant. Schedule and dimming features." },
    { id: 22, name: "Dress", price: 2299, category: "fashion", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", description: "Elegant dress with premium fabric. Perfect for parties and formal events. Available in multiple sizes." },
    { id: 23, name: "External SSD 1TB", price: 7999, category: "electronics", image: "https://images.unsplash.com/photo-1597872200969-2b65d56a16e1?w=400", description: "Portable SSD with 1TB storage and 1050MB/s read speed. Compact and rugged design with password protection." },
    { id: 24, name: "Handbag", price: 1899, category: "fashion", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400", description: "Stylish handbag with multiple compartments. Premium quality with adjustable strap. Perfect for office and casual use." }
  ];
  
  filteredProducts = [...allProducts];
  hideLoading();
  displayProducts();
  setupEventListeners();
}

// ========================================
// Event Listeners
// ========================================

function setupEventListeners() {
  // Search input
  const searchInput = getSearchInput();
  if (searchInput) {
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Search button
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.addEventListener('click', handleSearch);
    }
  }
  
  // Category filter
  const categorySelect = getCategorySelect();
  if (categorySelect) {
    categorySelect.addEventListener('change', handleFilter);
  }
  
  // Sort options
  const sortSelect = getSortSelect();
  if (sortSelect) {
    sortSelect.addEventListener('change', handleSort);
  }
}

// ========================================
// Search Functionality
// ========================================

function handleSearch() {
  currentPage = 1;
  applyFilters();
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ========================================
// Filter & Sort
// ========================================

function handleFilter() {
  currentPage = 1;
  applyFilters();
}

function handleSort() {
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  const searchInput = getSearchInput();
  const categorySelect = getCategorySelect();
  const sortSelect = getSortSelect();
  
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  const category = categorySelect ? categorySelect.value : 'all';
  const sortValue = sortSelect ? sortSelect.value : '';
  
  // Filter products
  filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });
  
  // Sort products
  switch (sortValue) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name-az':
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-za':
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      // Keep original order
      break;
  }
  
  displayProducts();
}

// ========================================
// Display Products
// ========================================

function displayProducts() {
  // Update results count
  const resultsCountElement = getResultsCountElement();
  if (resultsCountElement) {
    const start = (currentPage - 1) * productsPerPage + 1;
    const end = Math.min(currentPage * productsPerPage, filteredProducts.length);
    resultsCountElement.textContent = `Showing ${filteredProducts.length > 0 ? start + '-' + end : '0'} of ${filteredProducts.length} products`;
  }
  
  // Check for empty results
  if (filteredProducts.length === 0) {
    showEmpty();
    return;
  }
  
  // Calculate pagination
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const pageProducts = filteredProducts.slice(startIndex, endIndex);
  
  // Render products
  renderProducts(pageProducts);
  
  // Render pagination
  renderPagination();
}

function renderProducts(products) {
  const productsContainer = getProductsContainer();
  if (!productsContainer) return;
  
  productsContainer.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">
        <span class="product-category">${product.category}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x220?text=Product+Image'">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
        <div class="product-actions">
          <button class="btn btn-outline" onclick="viewProduct(${product.id})">
            <i class="fas fa-eye"></i> View Details
          </button>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ========================================
// Pagination
// ========================================

function renderPagination() {
  const paginationElement = getPaginationElement();
  if (!paginationElement) return;
  
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  
  if (totalPages <= 1) {
    paginationElement.innerHTML = '';
    return;
  }
  
  let paginationHTML = '';
  
  // Previous button
  paginationHTML += `
    <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
      <i class="fas fa-chevron-left"></i>
    </button>
  `;
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      paginationHTML += `
        <button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>
      `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      paginationHTML += `<button disabled>...</button>`;
    }
  }
  
  // Next button
  paginationHTML += `
    <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
      <i class="fas fa-chevron-right"></i>
    </button>
  `;
  
  paginationElement.innerHTML = paginationHTML;
}

function changePage(page) {
  const productsContainer = getProductsContainer();
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  if (page < 1 || page > totalPages) return;
  
  currentPage = page;
  displayProducts();
  
  // Scroll to top of products
  if (productsContainer) {
    productsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ========================================
// View Product Details
// ========================================

function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// ========================================
// Product Detail Page
// ========================================

function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  
  if (!productId) {
    showError();
    return;
  }
  
  // Try to get from localStorage or data.json
  const storedProducts = localStorage.getItem('allProducts');
  
  if (storedProducts) {
    const products = JSON.parse(storedProducts);
    const product = products.find(p => p.id === productId);
    if (product) {
      renderProductDetail(product);
      return;
    }
  }
  
  // Fetch from data.json
  fetch('data.json')
    .then(response => response.json())
    .then(products => {
      const product = products.find(p => p.id === productId);
      if (product) {
        localStorage.setItem('allProducts', JSON.stringify(products));
        renderProductDetail(product);
      } else {
        showError();
      }
    })
    .catch(() => {
      showError();
    });
}

function renderProductDetail(product) {
  const loadingElement = getLoadingElement();
  const errorElement = getErrorElement();
  const detailContainer = document.getElementById('productDetail');
  
  if (loadingElement) loadingElement.classList.add('hidden');
  if (errorElement) errorElement.classList.add('hidden');
  
  if (detailContainer) {
    detailContainer.innerHTML = `
      <div class="detail-image">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x400?text=Product+Image'">
      </div>
      <div class="detail-info">
        <span class="detail-category">${product.category}</span>
        <h1>${product.name}</h1>
        <p class="detail-price">₹${product.price.toLocaleString('en-IN')}</p>
        <p class="detail-description">${product.description}</p>
        <div class="detail-actions">
          <button class="btn btn-primary" onclick="addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <a href="index.html" class="btn btn-outline">
            <i class="fas fa-arrow-left"></i> Back to Products
          </a>
        </div>
      </div>
    `;
  }
}

function showError() {
  const loadingElement = getLoadingElement();
  const errorElement = getErrorElement();
  const detailContainer = document.getElementById('productDetail');
  
  if (loadingElement) loadingElement.classList.add('hidden');
  if (detailContainer) detailContainer.classList.add('hidden');
  if (errorElement) errorElement.classList.remove('hidden');
}

// ========================================
// Cart Functions
// ========================================

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  // Get product data
  let product;
  
  // Try from localStorage first
  const storedProducts = localStorage.getItem('allProducts');
  if (storedProducts) {
    const products = JSON.parse(storedProducts);
    product = products.find(p => p.id === productId);
  }
  
  // If not found, try from allProducts variable
  if (!product) {
    product = allProducts.find(p => p.id === productId);
  }
  
  if (!product) {
    // Try fetching from data.json
    fetch('data.json')
      .then(response => response.json())
      .then(products => {
        product = products.find(p => p.id === productId);
        if (product) {
          addProductToCart(product);
        } else {
          alert('Product not found!');
        }
      })
      .catch(() => {
        alert('Error adding product to cart');
      });
  } else {
    addProductToCart(product);
  }
}

function addProductToCart(product) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }
  
  saveCart(cart);
  alert(`${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  
  const cartCountElements = document.querySelectorAll('#cartCount');
  cartCountElements.forEach(element => {
    element.textContent = totalItems;
  });
}

// ========================================
// Cart Page Functions
// ========================================

function displayCart() {
  const cart = getCart();
  const emptyCartElement = document.getElementById('emptyCart');
  const cartContentElement = document.getElementById('cartContent');
  const cartItemsElement = document.getElementById('cartItems');
  const itemCountElement = document.getElementById('itemCount');
  const subtotalElement = document.getElementById('subtotal');
  const grandTotalElement = document.getElementById('grandTotal');
  
  if (cart.length === 0) {
    if (emptyCartElement) emptyCartElement.classList.remove('hidden');
    if (cartContentElement) cartContentElement.classList.add('hidden');
    return;
  }
  
  if (emptyCartElement) emptyCartElement.classList.add('hidden');
  if (cartContentElement) cartContentElement.classList.remove('hidden');
  
  // Calculate totals
  let subtotal = 0;
  let totalItems = 0;
  
  // Render cart items
  if (cartItemsElement) {
    cartItemsElement.innerHTML = cart.map((item, index) => {
      subtotal += item.price * item.qty;
      totalItems += item.qty;
      
      return `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100x100?text=Product'">
          </div>
          <div class="cart-item-info">
            <h3>${item.name}</h3>
            <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-controls">
              <button onclick="updateQuantity(${index}, -1)">-</button>
              <span>${item.qty}</span>
              <button onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">
              <i class="fas fa-trash"></i> Remove
            </button>
          </div>
        </div>
      `;
    }).join('');
  }
  
  // Update totals
  if (itemCountElement) itemCountElement.textContent = totalItems;
  if (subtotalElement) subtotalElement.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (grandTotalElement) grandTotalElement.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
}

function updateQuantity(index, change) {
  const cart = getCart();
  
  if (cart[index]) {
    cart[index].qty += change;
    
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    
    saveCart(cart);
    displayCart();
  }
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  displayCart();
}

function checkout() {
  const cart = getCart();
  
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  alert('Thank you for your order! This is a demo checkout.');
  
  // Clear cart after checkout
  localStorage.removeItem('cart');
  updateCartCount();
  displayCart();
}

// ========================================
// UI State Functions
// ========================================

function showLoading() {
  const loadingElement = getLoadingElement();
  const errorElement = getErrorElement();
  const emptyElement = getEmptyElement();
  const productsContainer = getProductsContainer();
  const paginationElement = getPaginationElement();
  
  if (loadingElement) loadingElement.classList.remove('hidden');
  if (errorElement) errorElement.classList.add('hidden');
  if (emptyElement) emptyElement.classList.add('hidden');
  if (productsContainer) productsContainer.innerHTML = '';
  if (paginationElement) paginationElement.innerHTML = '';
}

function hideLoading() {
  const loadingElement = getLoadingElement();
  if (loadingElement) loadingElement.classList.add('hidden');
}

function showError() {
  const loadingElement = getLoadingElement();
  const errorElement = getErrorElement();
  const emptyElement = getEmptyElement();
  const productsContainer = getProductsContainer();
  const paginationElement = getPaginationElement();
  
  if (loadingElement) loadingElement.classList.add('hidden');
  if (errorElement) errorElement.classList.remove('hidden');
  if (emptyElement) emptyElement.classList.add('hidden');
  if (productsContainer) productsContainer.innerHTML = '';
  if (paginationElement) paginationElement.innerHTML = '';
}

function showEmpty() {
  const loadingElement = getLoadingElement();
  const errorElement = getErrorElement();
  const emptyElement = getEmptyElement();
  const productsContainer = getProductsContainer();
  const paginationElement = getPaginationElement();
  
  if (loadingElement) loadingElement.classList.add('hidden');
  if (errorElement) errorElement.classList.add('hidden');
  if (emptyElement) emptyElement.classList.remove('hidden');
  if (productsContainer) productsContainer.innerHTML = '';
  if (paginationElement) paginationElement.innerHTML = '';
}