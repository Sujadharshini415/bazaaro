
const categories = [
    "Women",
    "Men",
    "Home & Kitchen",
    "Beauty & Accessories"
];

const productNames = {
    "Women": [
        "Printed Cotton Kurti",
        "Traditional Silk Saree",
        "Floral Anarkali Dress",
        "Embroidered Women's Top",
        "Casual Women's T-Shirt",
        "Women's Denim Jeans",
        "Elegant Party Gown",
        "Cotton Nightwear",
        "Printed Palazzo Set",
        "Women's Cotton Dupatta"
    ],

    "Men": [
        "Blue Checked Casual Shirt",
        "Men's Slim Fit Jeans",
        "Classic White T-Shirt",
        "Men's Formal Shirt",
        "Casual Hoodie",
        "Men's Cotton Kurta",
        "Sports Sneakers",
        "Casual Trousers",
        "Men's Polo T-Shirt",
        "Lightweight Jacket"
    ],

    "Home & Kitchen": [
        "Floral Cotton Bedsheet Set",
        "Embroidered Cushion Covers",
        "Red Non-Stick Cookware Set",
        "Ceramic Dinner Set",
        "Decorative Table Lamp",
        "Cotton Bath Towel Set",
        "Minimal Wall Clock",
        "Kitchen Storage Jar Set",
        "Printed Table Runner",
        "Decorative Indoor Planter"
    ],

    "Beauty & Accessories": [
        "Gold-Plated Pearl Jhumkas",
        "Makeup Brush Set",
        "Classic Women's Handbag",
        "Rose Gold Wrist Watch",
        "Floral Hair Clip Set",
        "Matte Lip Colour Set",
        "Pearl Necklace Set",
        "Women's Sunglasses",
        "Makeup Organizer Pouch",
        "Decorative Bangles Set"
    ]
};

const imageIds = [
    "photo-1583391733958-d4a7f4a1f7f8",
    "photo-1610030469983-98e550d6193c",
    "photo-1595777457583-95e059d581b8",
    "photo-1551163943-3f6a855d1153",
    "photo-1503342217505-b0a15ec3261c",
    "photo-1541099649105-f69ad21f3246",
    "photo-1566174053879-31528523f8ae",
    "photo-1571513722275-4b41940f54b8",
    "photo-1585487000160-6ebcf5d7e5f5",
    "photo-1606293926075-69a00dbfde81"
];

let products = [];
let cart = {};
let wishlist = new Set();
let selectedCategory = "All";

// Generate 40 products
let id = 1;

categories.forEach(category => {

    productNames[category].forEach((name, index) => {

        let price = 299 + (index * 150) + 
                    (categories.indexOf(category) * 100);

        let oldPrice = price + 500;

        let image = imageIds[index];

        products.push({
            id: id++,
            name: name,
            category: category,
            price: price,
            oldPrice: oldPrice,
            rating: (4.2 + (index % 7) * 0.1).toFixed(1),
            image: `https://images.unsplash.com/${image}?auto=format&fit=crop&w=600&q=80`
        });

    });

});

// Display products
function displayProducts() {

    let searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let filtered = products.filter(product => {

        let categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let searchMatch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        return categoryMatch && searchMatch;

    });

    let sortValue = document.getElementById("sort").value;

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "discount") {
        filtered.sort((a, b) =>
            discount(b) - discount(a)
        );
    }

    document.getElementById("count").textContent =
        filtered.length + " products";

    let grid = document.getElementById("productGrid");

    grid.innerHTML = "";

    document.getElementById("empty").hidden =
        filtered.length !== 0;

    filtered.forEach(product => {

        let card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <span class="discount">
                    ${discount(product)}% off
                </span>

                <button class="heart ${
                    wishlist.has(product.id) ? "saved" : ""
                }" onclick="toggleWishlist(${product.id})">

                    ${wishlist.has(product.id) ? "♥" : "♡"}

                </button>

            </div>

            <div class="product-info">

                <div class="product-category">
                    ${product.category}
                </div>

                <p class="product-name">
                    ${product.name}
                </p>

                <div class="price-section">

                    <span class="price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>

                    <span class="discount-text">
                        ${discount(product)}% off
                    </span>

                </div>

                <div class="product-bottom">

                    <span class="rating">
                        ★ ${product.rating}
                    </span>

                    <button class="add-cart"
                        onclick="addToCart(${product.id})">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;

        grid.appendChild(card);

    });

}

// Calculate discount
function discount(product) {

    return Math.round(
        ((product.oldPrice - product.price) /
        product.oldPrice) * 100
    );

}

// Category filtering
document.querySelectorAll("[data-category]").forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        document.querySelectorAll("[data-category]").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.category === selectedCategory
            );
        });

        document.getElementById("heading").textContent =
            selectedCategory === "All"
                ? "All products"
                : selectedCategory;

        displayProducts();

    });

});

// Search products
document.getElementById("search").addEventListener(
    "input",
    displayProducts
);

// Sort products
document.getElementById("sort").addEventListener(
    "change",
    displayProducts
);

// Add to cart
function addToCart(id) {

    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }

    updateCart();

    showToast("Product added to cart!");

}

// Update cart
function updateCart() {

    let totalItems = Object.values(cart)
        .reduce((sum, quantity) => sum + quantity, 0);

    document.getElementById("cartCount").textContent =
        totalItems;

    displayCart();

}

// Display cart
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;

    let items = Object.entries(cart);

    if (items.length === 0) {

        cartItems.innerHTML =
            "<p class='empty-cart'>Your cart is empty.</p>";

    }

    items.forEach(([id, quantity]) => {

        let product = products.find(p => p.id === Number(id));

        if (!product) return;

        subtotal += product.price * quantity;

        let item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div>

                <h4>${product.name}</h4>

                <p>₹${product.price}</p>

                <div class="quantity">

                    <button onclick="changeQuantity(${id}, -1)">
                        −
                    </button>

                    <span>${quantity}</span>

                    <button onclick="changeQuantity(${id}, 1)">
                        +
                    </button>

                    <button class="remove"
                        onclick="removeFromCart(${id})">
                        Remove
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(item);

    });

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

}

// Change quantity
function changeQuantity(id, amount) {

    cart[id] += amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    updateCart();

}

// Remove cart item
function removeFromCart(id) {

    delete cart[id];

    updateCart();

}

// Wishlist
function toggleWishlist(id) {

    if (wishlist.has(id)) {

        wishlist.delete(id);

    } else {

        wishlist.add(id);

    }

    displayProducts();

    displayWishlist();

}

// Display wishlist
function displayWishlist() {

    let container = document.getElementById("wishlistItems");

    container.innerHTML = "";

    wishlist.forEach(id => {

        let product = products.find(p => p.id === id);

        if (!product) return;

        let item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div>

                <h4>${product.name}</h4>

                <p>₹${product.price}</p>

                <button class="add-cart"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button class="remove"
                    onclick="toggleWishlist(${product.id})">
                    Remove
                </button>

            </div>

        `;

        container.appendChild(item);

    });

    if (wishlist.size === 0) {

        container.innerHTML =
            "<p class='empty-cart'>Your wishlist is empty.</p>";

    }

}

// Open cart
document.getElementById("cartOpen").onclick = () => {

    document.getElementById("overlay").style.display = "block";

    document.getElementById("cartPanel").style.display = "block";

    document.getElementById("wishlistPanel").style.display = "none";

    displayCart();

};

// Open wishlist
document.getElementById("wishlistOpen").onclick = () => {

    document.getElementById("overlay").style.display = "block";

    document.getElementById("wishlistPanel").style.display = "block";

    document.getElementById("cartPanel").style.display = "none";

    displayWishlist();

};

// Close panels
function closePanels() {

    document.getElementById("overlay").style.display = "none";

    document.getElementById("cartPanel").style.display = "none";

    document.getElementById("wishlistPanel").style.display = "none";

}

document.getElementById("overlay").onclick = closePanels;

// Checkout demo
document.getElementById("checkout").onclick = () => {

    showToast("Checkout demo - Payment gateway not connected.");

};

// Reset filters
function resetFilters() {

    selectedCategory = "All";

    document.getElementById("search").value = "";

    document.getElementById("heading").textContent = "All products";

    document.querySelectorAll("[data-category]").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === "All"
        );

    });

    displayProducts();

}

// Toast message
function showToast(message) {

    let toast = document.getElementById("toast");

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 2000);

}

// Initial display
displayProducts();

updateCart();
