
/* =====================================================
   BELIBOOK.COM - MAIN JAVASCRIPT
   ===================================================== */


/* =====================================================
   1. GLOBAL CONFIGURATION
   ===================================================== */

const BOOKS_PER_PAGE = 12;

const STORAGE_KEY = "belibook_cart";

let currentPage = 1;
let filteredProducts = [];
let cart = loadCart();


/* =====================================================
   2. DOM ELEMENTS
   ===================================================== */

const elements = {
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),

    categoryContainer: document.getElementById("categoryContainer"),

    featuredBooks: document.getElementById("featuredBooks"),
    bestSellerBooks: document.getElementById("bestSellerBooks"),
    newArrivals: document.getElementById("newArrivals"),

    allBooks: document.getElementById("allBooks"),

    categoryFilter: document.getElementById("categoryFilter"),
    originFilter: document.getElementById("originFilter"),
    sortFilter: document.getElementById("sortFilter"),

    resetFilter: document.getElementById("resetFilter"),
    catalogResult: document.getElementById("catalogResult"),
    emptyState: document.getElementById("emptyState"),
    loadMoreButton: document.getElementById("loadMoreButton"),

    cartCount: document.getElementById("cartCount"),
    cartBadge: document.getElementById("cartBadge"),
    cartItems: document.getElementById("cartItems"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutButton: document.getElementById("checkoutButton"),

    productDetail: document.getElementById("productDetail"),

    newsletterForm: document.getElementById("newsletterForm"),
    newsletterEmail: document.getElementById("newsletterEmail")
};


/* =====================================================
   3. HELPER FUNCTIONS
   ===================================================== */

// Format harga menjadi Rupiah
function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(price) || 0);
}


// Escape HTML agar teks data tidak dianggap sebagai markup
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// Gambar cadangan jika sampul tidak tersedia
function getFallbackImage() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="400" height="550"
             viewBox="0 0 400 550">
            <rect width="400" height="550" fill="#f1f3f5"/>
            <text x="200" y="260"
                  text-anchor="middle"
                  font-size="28"
                  font-family="Arial"
                  fill="#142746">
                BELIBOOK
            </text>
            <text x="200" y="300"
                  text-anchor="middle"
                  font-size="18"
                  font-family="Arial"
                  fill="#6b7280">
                Cover unavailable
            </text>
        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
}


// Mengambil produk berdasarkan ID
function getProductById(id) {
    return window.products.find(
        product => Number(product.id) === Number(id)
    );
}


/* =====================================================
   4. BOOK CARD COMPONENT
   ===================================================== */

function createBookCard(book) {
    const image = book.cover || getFallbackImage();

    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="book-card h-100">

                <div class="book-image-wrapper">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(book.title)}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src=getFallbackImage()"
                    >

                    <button
                        class="book-detail-btn"
                        data-action="detail"
                        data-id="${book.id}"
                        aria-label="Lihat detail ${escapeHTML(book.title)}"
                    >
                        <i class="bi bi-eye"></i>
                    </button>

                </div>

                <div class="book-card-body">

                    <span class="book-category">
                        ${escapeHTML(book.category)}
                    </span>

                    <h5 class="book-title">
                        ${escapeHTML(book.title)}
                    </h5>

                    <p class="book-author">
                        ${escapeHTML(book.author)}
                    </p>

                    <div class="book-rating">
                        <i class="bi bi-star-fill"></i>
                        <span>${Number(book.rating || 0).toFixed(1)}</span>
                    </div>

                    <div class="book-price">
                        ${formatPrice(book.price)}
                    </div>

                    <button
                        class="btn btn-add-cart w-100"
                        data-action="add"
                        data-id="${book.id}"
                    >
                        <i class="bi bi-cart-plus"></i>
                        Add to Cart
                    </button>

                </div>

            </div>
        </div>
    `;
}


/* =====================================================
   5. RENDER BOOKS
   ===================================================== */

function renderBooks(container, books) {
    if (!container) return;

    if (books.length === 0) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = books
        .map(book => createBookCard(book))
        .join("");
}


// Featured books
function renderFeaturedBooks() {
    const featured = window.products.slice(0, 8);

    renderBooks(elements.featuredBooks, featured);
}


// Best sellers berdasarkan rating tertinggi
function renderBestSellers() {
    const bestSellers = [...window.products]
        .sort((a, b) => Number(b.rating) - Number(a.rating))
        .slice(0, 8);

    renderBooks(elements.bestSellerBooks, bestSellers);
}


// New arrivals berdasarkan urutan data
function renderNewArrivals() {
    const newBooks = [...window.products]
        .slice(-8)
        .reverse();

    renderBooks(elements.newArrivals, newBooks);
}


/* =====================================================
   6. CATEGORY SECTION
   ===================================================== */

function renderCategories() {
    const categories = window.bookCategories || [];

    if (!elements.categoryContainer) return;

    const categoryIcons = {
        "Fiction": "bi-book",
        "Self Improvement": "bi-lightbulb",
        "Business": "bi-briefcase",
        "Technology": "bi-cpu",
        "Biography": "bi-person-vcard",
        "Education": "bi-mortarboard",
        "Religion": "bi-book-half",
        "History": "bi-hourglass-split",
        "Romance": "bi-heart",
        "Fantasy": "bi-stars"
    };

    elements.categoryContainer.innerHTML = categories
        .map(category => {
            const icon = categoryIcons[category] || "bi-book";

            return `
                <div class="category-card"
                     data-category="${escapeHTML(category)}">

                    <div class="category-icon">
                        <i class="bi ${icon}"></i>
                    </div>

                    <h6>${escapeHTML(category)}</h6>

                </div>
            `;
        })
        .join("");
}


// Mengisi pilihan kategori pada dropdown filter
function populateCategoryFilter() {
    if (!elements.categoryFilter) return;

    const categories = window.bookCategories || [];

    elements.categoryFilter.innerHTML = `
        <option value="all">All Categories</option>

        ${categories.map(category => `
            <option value="${escapeHTML(category)}">
                ${escapeHTML(category)}
            </option>
        `).join("")}
    `;
}


/* =====================================================
   7. SEARCH AND FILTER
   ===================================================== */

function applyFilters() {
    const searchTerm = elements.searchInput
        ? elements.searchInput.value.trim().toLowerCase()
        : "";

    const selectedCategory = elements.categoryFilter
        ? elements.categoryFilter.value
        : "all";

    const selectedOrigin = elements.originFilter
        ? elements.originFilter.value
        : "all";

    const sortValue = elements.sortFilter
        ? elements.sortFilter.value
        : "default";


    // Filter berdasarkan judul, penulis, atau kategori
    filteredProducts = window.products.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        const matchesOrigin =
            selectedOrigin === "all" ||
            book.origin === selectedOrigin;

        return matchesSearch && matchesCategory && matchesOrigin;
    });


    // Sorting
    if (sortValue === "price-low") {
        filteredProducts.sort(
            (a, b) => Number(a.price) - Number(b.price)
        );

    } else if (sortValue === "price-high") {
        filteredProducts.sort(
            (a, b) => Number(b.price) - Number(a.price)
        );

    } else if (sortValue === "rating") {
        filteredProducts.sort(
            (a, b) => Number(b.rating) - Number(a.rating)
        );
    }


    currentPage = 1;

    renderCatalog();
}


// Menampilkan katalog dengan pagination
function renderCatalog() {
    const startIndex = 0;
    const endIndex = currentPage * BOOKS_PER_PAGE;

    const visibleBooks = filteredProducts.slice(
        startIndex,
        endIndex
    );

    renderBooks(elements.allBooks, visibleBooks);


    // Jumlah hasil pencarian
    if (elements.catalogResult) {
        elements.catalogResult.textContent =
            `Showing ${visibleBooks.length} of ${filteredProducts.length} books`;
    }


    // Empty state
    if (elements.emptyState) {
        elements.emptyState.classList.toggle(
            "d-none",
            filteredProducts.length > 0
        );
    }


    // Tombol Load More
    if (elements.loadMoreButton) {
        elements.loadMoreButton.classList.toggle(
            "d-none",
            visibleBooks.length >= filteredProducts.length
        );
    }
}


// Reset seluruh filter
function resetFilters() {
    if (elements.searchInput) {
        elements.searchInput.value = "";
    }

    if (elements.categoryFilter) {
        elements.categoryFilter.value = "all";
    }

    if (elements.originFilter) {
        elements.originFilter.value = "all";
    }

    if (elements.sortFilter) {
        elements.sortFilter.value = "default";
    }

    applyFilters();
}


/* =====================================================
   8. PRODUCT DETAIL MODAL
   ===================================================== */

function showProductDetail(id) {
    const book = getProductById(id);

    if (!book || !elements.productDetail) return;

    const image = book.cover || getFallbackImage();

    elements.productDetail.innerHTML = `
        <div class="row g-4">

            <div class="col-md-5 text-center">

                <img
                    src="${escapeHTML(image)}"
                    alt="${escapeHTML(book.title)}"
                    class="img-fluid rounded"
                    style="max-height: 350px; object-fit: contain;"
                    onerror="this.onerror=null; this.src=getFallbackImage()"
                >

            </div>

            <div class="col-md-7">

                <span class="badge bg-light text-dark mb-2">
                    ${escapeHTML(book.category)}
                </span>

                <h3 class="fw-bold">
                    ${escapeHTML(book.title)}
                </h3>

                <p class="text-muted">
                    By ${escapeHTML(book.author)}
                </p>

                <div class="mb-3">
                    <i class="bi bi-star-fill text-warning"></i>
                    ${Number(book.rating || 0).toFixed(1)} / 5
                </div>

                <h4 class="fw-bold text-primary mb-3">
                    ${formatPrice(book.price)}
                </h4>

                <p>
                    ${escapeHTML(book.description)}
                </p>

                <p class="small text-muted">
                    Origin: ${escapeHTML(book.origin)}
                </p>

                <button
                    class="btn btn-primary"
                    data-action="add"
                    data-id="${book.id}"
                >
                    <i class="bi bi-cart-plus"></i>
                    Add to Cart
                </button>

            </div>

        </div>
    `;

    const modalElement = document.getElementById("productModal");

    if (modalElement && window.bootstrap) {
        const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
        modal.show();
    }
}


/* =====================================================
   9. SHOPPING CART - LOCAL STORAGE
   ===================================================== */

// Mengambil cart yang tersimpan di browser
function loadCart() {
    try {
        const savedCart = localStorage.getItem(STORAGE_KEY);

        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Unable to load cart:", error);
        return [];
    }
}


// Menyimpan cart
function saveCart() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
    );
}


// Menambahkan buku ke cart
function addToCart(id) {
    const book = getProductById(id);

    if (!book) return;

    const existingItem = cart.find(
        item => Number(item.id) === Number(id)
    );

    if (existingItem) {
        existingItem.quantity += 1;

    } else {
        cart.push({
            id: book.id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    alert(`${book.title} added to your cart!`);
}


// Mengubah jumlah buku
function updateCartQuantity(id, change) {
    const item = cart.find(
        item => Number(item.id) === Number(id)
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(
            cartItem => Number(cartItem.id) !== Number(id)
        );
    }

    saveCart();
    renderCart();
}


// Menghapus buku dari cart
function removeFromCart(id) {
    cart = cart.filter(
        item => Number(item.id) !== Number(id)
    );

    saveCart();
    renderCart();
}


// Menghitung total jumlah buku
function getCartItemCount() {
    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}


// Menghitung total harga
function getCartTotal() {
    return cart.reduce((total, item) => {
        const book = getProductById(item.id);

        if (!book) return total;

        return total + Number(book.price) * item.quantity;
    }, 0);
}


// Menampilkan cart
function renderCart() {
    const totalItems = getCartItemCount();
    const totalPrice = getCartTotal();

    if (elements.cartCount) {
        elements.cartCount.textContent = totalItems;
    }

    if (elements.cartBadge) {
        elements.cartBadge.textContent = totalItems;
        elements.cartBadge.classList.toggle(
            "d-none",
            totalItems === 0
        );
    }

    if (!elements.cartItems) return;


    if (cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="text-center py-4">
                <i class="bi bi-cart-x fs-1 text-muted"></i>
                <p class="mt-3 text-muted">
                    Your shopping cart is empty.
                </p>
            </div>
        `;

    } else {
        elements.cartItems.innerHTML = cart
            .map(item => {
                const book = getProductById(item.id);

                if (!book) return "";

                const image = book.cover || getFallbackImage();

                return `
                    <div class="cart-item d-flex gap-3 mb-3">

                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(book.title)}"
                            style="width: 65px; height: 85px; object-fit: contain;"
                            onerror="this.onerror=null; this.src=getFallbackImage()"
                        >

                        <div class="flex-grow-1">

                            <h6 class="mb-1">
                                ${escapeHTML(book.title)}
                            </h6>

                            <p class="small text-muted mb-2">
                                ${formatPrice(book.price)}
                            </p>

                            <div class="d-flex align-items-center gap-2">

                                <button
                                    class="btn btn-sm btn-outline-secondary"
                                    data-action="decrease"
                                    data-id="${book.id}"
                                    aria-label="Decrease quantity"
                                >
                                    -
                                </button>

                                <span>${item.quantity}</span>

                                <button
                                    class="btn btn-sm btn-outline-secondary"
                                    data-action="increase"
                                    data-id="${book.id}"
                                    aria-label="Increase quantity"
                                >
                                    +
                                </button>

                                <button
                                    class="btn btn-sm text-danger ms-auto"
                                    data-action="remove"
                                    data-id="${book.id}"
                                >
                                    <i class="bi bi-trash"></i>
                                </button>

                            </div>

                        </div>

                    </div>
                `;
            })
            .join("");
    }


    if (elements.cartTotal) {
        elements.cartTotal.textContent = formatPrice(totalPrice);
    }

    if (elements.checkoutButton) {
        elements.checkoutButton.disabled = cart.length === 0;
    }
}


/* =====================================================
   10. CHECKOUT
   ===================================================== */

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Thank you for shopping at Belibook!\n\n" +
        "Your total is " + formatPrice(getCartTotal()) +
        "\n\nCheckout functionality will be connected to a backend in a future development stage."
    );
}


/* =====================================================
   11. NEWSLETTER
   ===================================================== */

function handleNewsletter(event) {
    event.preventDefault();

    const email = elements.newsletterEmail
        ? elements.newsletterEmail.value.trim()
        : "";

    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    alert("Thank you for subscribing to Belibook!");

    elements.newsletterForm.reset();
}


/* =====================================================
   12. EVENT LISTENERS
   ===================================================== */

// Search form
if (elements.searchForm) {
    elements.searchForm.addEventListener("submit", event => {
        event.preventDefault();

        applyFilters();

        document.getElementById("catalog")?.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// Search input
if (elements.searchInput) {
    elements.searchInput.addEventListener(
        "input",
        applyFilters
    );
}


// Category filter
if (elements.categoryFilter) {
    elements.categoryFilter.addEventListener(
        "change",
        applyFilters
    );
}


// Origin filter
if (elements.originFilter) {
    elements.originFilter.addEventListener(
        "change",
        applyFilters
    );
}


// Sort filter
if (elements.sortFilter) {
    elements.sortFilter.addEventListener(
        "change",
        applyFilters
    );
}


// Reset filter
if (elements.resetFilter) {
    elements.resetFilter.addEventListener(
        "click",
        resetFilters
    );
}


// Load more books
if (elements.loadMoreButton) {
    elements.loadMoreButton.addEventListener("click", () => {
        currentPage++;
        renderCatalog();
    });
}


// Category card click
if (elements.categoryContainer) {
    elements.categoryContainer.addEventListener("click", event => {
        const categoryCard = event.target.closest("[data-category]");

        if (!categoryCard) return;

        const category = categoryCard.dataset.category;

        if (elements.categoryFilter) {
            elements.categoryFilter.value = category;
        }

        applyFilters();

        document.getElementById("catalog")?.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// Event delegation untuk tombol buku dan cart
document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "add") {
        addToCart(id);

    } else if (action === "detail") {
        showProductDetail(id);

    } else if (action === "increase") {
        updateCartQuantity(id, 1);

    } else if (action === "decrease") {
        updateCartQuantity(id, -1);

    } else if (action === "remove") {
        removeFromCart(id);
    }
});


// Checkout
if (elements.checkoutButton) {
    elements.checkoutButton.addEventListener(
        "click",
        checkout
    );
}


// Newsletter
if (elements.newsletterForm) {
    elements.newsletterForm.addEventListener(
        "submit",
        handleNewsletter
    );
}


/* =====================================================
   13. INITIALIZE APPLICATION
   ===================================================== */

async function initializeApp() {
    try {
        // Menunggu proses pencarian cover dari products.js
        if (window.productsReady) {
            await window.productsReady;
        }

        if (!Array.isArray(window.products)) {
            throw new Error("Product data is not available.");
        }

        // Menampilkan seluruh bagian website
        renderCategories();
        populateCategoryFilter();

        renderFeaturedBooks();
        renderBestSellers();
        renderNewArrivals();

        // Menampilkan katalog
        filteredProducts = [...window.products];
        renderCatalog();

        // Menampilkan shopping cart
        renderCart();

        console.log("Belibook application initialized successfully.");
        console.log(`Total books: ${window.products.length}`);

    } catch (error) {
        console.error("Belibook initialization failed:", error);
    }
}


// Jalankan aplikasi
initializeApp();
