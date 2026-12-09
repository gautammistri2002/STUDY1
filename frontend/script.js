// ==========================================
// PRODUCT DATA
// ==========================================

const products = [

    {
        id: 1,
        brand: "Apple",
        name: "iPhone 15 Pro",
        category: "Mobile",
        price: 134900,
        oldPrice: 144900,
        rating: 4.8,
        storage: "8/128",
        screen: "6.5",
        icon: '<img src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80" alt="iPhone" style="width:100%;height:100%;object-fit:cover;">',
        specification: "8GB RAM \u2022 128GB Storage \u2022 5G \u2022 Super Retina XDR"
    },

    {
        id: 2,
        brand: "HP",
        name: "HP Spectre x360",
        category: "Laptop",
        price: 114999,
        oldPrice: 134999,
        rating: 4.7,
        storage: "16/512",
        screen: "15.6",
        icon: '<img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=500&q=80" alt="HP Laptop" style="width:100%;height:100%;object-fit:cover;">',
        specification: "16GB RAM \u2022 512GB SSD \u2022 15.6 inch 4K Touch"
    },

    {
        id: 3,
        brand: "Samsung",
        name: "Galaxy S24 Ultra",
        category: "Mobile",
        price: 129999,
        oldPrice: 149999,
        rating: 4.9,
        storage: "16/512",
        screen: "6.5",
        icon: '<img src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500&q=80" alt="Samsung Mobile" style="width:100%;height:100%;object-fit:cover;">',
        specification: "16GB RAM \u2022 512GB Storage \u2022 5G \u2022 Dynamic AMOLED"
    },

    {
        id: 4,
        brand: "Dell",
        name: "Dell XPS 15",
        category: "Laptop",
        price: 164999,
        oldPrice: 184999,
        rating: 4.8,
        storage: "16/1000",
        screen: "15.6",
        icon: '<img src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80" alt="Dell Laptop" style="width:100%;height:100%;object-fit:cover;">',
        specification: "16GB RAM \u2022 1TB SSD \u2022 15.6 inch OLED"
    },

    {
        id: 5,
        brand: "Vivo",
        name: "Vivo X100 Pro",
        category: "Mobile",
        price: 89999,
        oldPrice: 94999,
        rating: 4.6,
        storage: "8/128",
        screen: "6.5",
        icon: '<img src="https://images.unsplash.com/photo-1598327105666-5b89351cb315?auto=format&fit=crop&w=500&q=80" alt="Vivo Mobile" style="width:100%;height:100%;object-fit:cover;">',
        specification: "8GB RAM \u2022 128GB Storage \u2022 Zeiss Optics \u2022 AMOLED"
    },

    {
        id: 6,
        brand: "Lenovo",
        name: "Lenovo ThinkPad X1",
        category: "Laptop",
        price: 144999,
        oldPrice: 164999,
        rating: 4.7,
        storage: "16/1000",
        screen: "15.6",
        icon: '<img src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=80" alt="Lenovo Laptop" style="width:100%;height:100%;object-fit:cover;">',
        specification: "16GB RAM \u2022 1TB SSD \u2022 Ultra Slim \u2022 4K Display"
    },

    {
        id: 7,
        brand: "Apple",
        name: "AirPods Pro",
        category: "Audio",
        price: 24900,
        oldPrice: 26900,
        rating: 4.9,
        storage: "all",
        screen: "all",
        icon: '<img src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=80" alt="AirPods Pro" style="width:100%;height:100%;object-fit:cover;">',
        specification: "Active Noise Cancellation \u2022 Spatial Audio"
    },

    {
        id: 8,
        brand: "Asus",
        name: "Asus ROG Zephyrus",
        category: "Laptop",
        price: 154999,
        oldPrice: 179999,
        rating: 4.8,
        storage: "16/1000",
        screen: "15.6",
        icon: '<img src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80" alt="Asus Laptop" style="width:100%;height:100%;object-fit:cover;">',
        specification: "16GB RAM \u2022 1TB SSD \u2022 RTX 4080 \u2022 Mini LED"
    }

];

// ==========================================
// USER PRIVACY & DATA ISOLATION (STRICT PER ACCOUNT)
// ==========================================

function getActiveUserEmail() {
    try {
        const stored = localStorage.getItem("electromart_user");
        if (stored) {
            const user = JSON.parse(stored);
            if (user && user.email) {
                return user.email.toLowerCase().trim();
            }
        }
    } catch (e) { }
    return null;
}

function getCartStorageKey() {
    const email = getActiveUserEmail();
    return email ? `cart_user_${email}` : "cart_guest";
}

function getWishlistStorageKey() {
    const email = getActiveUserEmail();
    return email ? `wishlist_user_${email}` : "wishlist_guest";
}

function getOrdersStorageKey() {
    const email = getActiveUserEmail();
    return email ? `orders_user_${email}` : "orders_guest";
}

function getLocalOrders() {
    try {
        const stored = localStorage.getItem(getOrdersStorageKey());
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveLocalOrder(order) {
    if (!order || !order.orderCode) return;

    const activeKey = getOrdersStorageKey();
    const saveToKey = (key) => {
        try {
            const stored = localStorage.getItem(key);
            const list = stored ? JSON.parse(stored) : [];
            const filtered = Array.isArray(list) ? list.filter(o => o.orderCode !== order.orderCode) : [];
            filtered.unshift(order);
            localStorage.setItem(key, JSON.stringify(filtered));
        } catch (e) { }
    };

    saveToKey(activeKey);

    if (order.email) {
        const emailKey = `orders_user_${order.email.toLowerCase().trim()}`;
        if (emailKey !== activeKey) {
            saveToKey(emailKey);
        }
    }
}

function getAllLocalOrders() {
    const all = [];
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && (key.startsWith("orders_user_") || key === "orders_guest")) {
                const parsed = JSON.parse(localStorage.getItem(key) || "[]");
                if (Array.isArray(parsed)) {
                    all.push(...parsed);
                }
            }
        }
    } catch (e) { }
    return all;
}

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

let cart = [];
let wishlist = [];

function loadUserData() {
    // Purge old global shared keys so they never leak into any account
    try {
        localStorage.removeItem("cart");
        localStorage.removeItem("wishlist");
    } catch (e) { }

    const cartKey = getCartStorageKey();
    const wishKey = getWishlistStorageKey();

    try {
        const cartData = localStorage.getItem(cartKey);
        cart = cartData ? JSON.parse(cartData) : [];
        if (!Array.isArray(cart)) cart = [];
    } catch (e) {
        cart = [];
    }

    try {
        const wishData = localStorage.getItem(wishKey);
        wishlist = wishData ? JSON.parse(wishData) : [];
        if (!Array.isArray(wishlist)) wishlist = [];
    } catch (e) {
        wishlist = [];
    }

    updateCartCount();
}

// Function alias for backward compatibility
function loadUserCart() {
    loadUserData();
}

// Initial load for active session
loadUserData();

// ==========================================
// SAVE DATA (STRICT PER-USER PRIVACY)
// ==========================================

function saveData() {
    const cartKey = getCartStorageKey();
    const wishKey = getWishlistStorageKey();

    // Save strictly to this active user's key only!
    localStorage.setItem(cartKey, JSON.stringify(cart));
    localStorage.setItem(wishKey, JSON.stringify(wishlist));

    // Never save to generic 'cart' or 'wishlist' to prevent cross-account leaks
    try {
        localStorage.removeItem("cart");
        localStorage.removeItem("wishlist");
    } catch (e) { }

    updateCartCount();
}

// ==========================================
// CART COUNT
// ==========================================

function updateCartCount() {
    const countEl = document.getElementById("cartCount");
    if (countEl) {
        countEl.innerText = cart.length;
    }
}

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

let currentProductList = products;

function displayProducts(list = currentProductList) {
    currentProductList = list;

    const container =
        document.getElementById(
            "productContainer"
        );
    if (!container) return;

    const countEl = document.getElementById("productCount");
    if (countEl) {
        countEl.innerText = list.length + " Products";
    }

    if (list.length === 0) {

        container.innerHTML = `
            <div style="
                grid-column:1/-1;
                background:white;
                padding:50px;
                text-align:center;
                border-radius:12px;
            ">
                <h2>No Products Found</h2>

                <p>
                    Try changing your filters.
                </p>
            </div>
        `;

        return;
    }

    container.innerHTML = "";

    list.forEach(product => {

        const isWishlisted =
            wishlist.includes(product.id);
        const inCart =
            cart.includes(product.id);

        container.innerHTML += `

            <div class="product">

                <button
                    class="wishlist"
                    onclick="toggleWishlist(${product.id})"
                >

                    ${isWishlisted
                ? '<i class="fa-solid fa-heart" style="color: red;"></i>'
                : '<i class="fa-regular fa-heart"></i>'
            }

                </button>

                <div class="product-image" onclick="productDetails(${product.id})" style="cursor:pointer;" title="View ${product.name}">

                    ${product.icon}

                </div>

                <div class="product-info">

                    <div class="brand" onclick="productDetails(${product.id})" style="cursor:pointer;">

                        ${product.brand}

                    </div>

                    <h3 onclick="productDetails(${product.id})" style="cursor:pointer;" title="View ${product.name}">

                        ${product.name}

                    </h3>

                    <div class="specification">

                        ${product.specification}

                    </div>

                    <div class="rating">

                        \u2605 ${product.rating}

                        \u2022 Assured Quality

                    </div>

                    <div class="price">

                        \u20B9${product.price.toLocaleString("en-IN")}

                        <span class="old-price">

                            \u20B9${product.oldPrice.toLocaleString("en-IN")}

                        </span>

                    </div>

                    <div class="product-buttons">

                        <button
                            onclick="productDetails(${product.id})"
                        >

                            Details

                        </button>

                        ${inCart
                ? `<button
                                class="buy in-cart"
                                onclick="removeFromCart(${product.id})"
                                style="background:#fee2e2; color:#dc2626; border:1px solid #fca5a5;"
                                title="Remove from cart"
                              >
                                <i class="fa-solid fa-trash-can" style="margin-right:4px;"></i> Remove
                              </button>`
                : `<button
                                class="buy"
                                onclick="addToCart(${product.id})"
                              >
                                Add To Cart
                              </button>`
            }

                    </div>

                </div>

            </div>

        `;

    });

}

// ==========================================
// ADD TO CART & CART ACTIONS
// ==========================================

function addToCart(id) {
    cart.push(id);
    saveData();
    displayProducts();
    showToast("Product added to cart!");
}

function removeFromCart(id) {
    const before = cart.length;
    cart = cart.filter(productId => productId !== id);
    saveData();
    displayProducts();
    if (cart.length < before) {
        showToast("Removed from cart");
    }
}

function removeCartItemByIndex(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        saveData();
        displayProducts();
        showToast("Item removed from cart");
        showCart();
    }
}

function changeCartQuantity(id, delta) {
    if (delta > 0) {
        cart.push(id);
    } else if (delta < 0) {
        const idx = cart.indexOf(id);
        if (idx !== -1) {
            cart.splice(idx, 1);
        }
    }
    saveData();
    displayProducts();
    showCart();
}

function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    saveData();
    displayProducts();
    showToast("Cart cleared");
    showCart();
}

// ==========================================
// WISHLIST
// ==========================================

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist =
            wishlist.filter(
                productId =>
                    productId !== id
            );

        showToast(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(id);

        showToast(
            "Added to wishlist"
        );
    }

    saveData();

    displayProducts();
}

// ==========================================
// SHOW WISHLIST (ACCOUNT ISOLATED)
// ==========================================

function showWishlist() {
    const user = getLoggedInUser();
    const titleText = user && user.name ? `${user.name.split(' ')[0]}'s Wishlist` : "My Wishlist";
    const items = products.filter(product => wishlist.includes(product.id));

    let html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-heart" style="color:#ef4444;"></i> ${titleText}
            </h2>
            ${user && user.email
            ? `<span style="font-size:12px; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:4px 10px; border-radius:20px; font-weight:600;"><i class="fa-solid fa-circle-check"></i> ${user.email}</span>`
            : `<span style="font-size:12px; color:#64748b; background:#f1f5f9; padding:4px 10px; border-radius:20px;">Guest Wishlist</span>`
        }
        </div>
    `;

    if (items.length === 0) {
        html += `
            <div style="text-align:center; padding:45px 15px;">
                <i class="fa-regular fa-heart" style="font-size:38px; color:#94a3b8; margin-bottom:12px;"></i>
                <h3 style="color:#1e293b; margin-bottom:6px; font-size:18px;">Your wishlist is empty</h3>
                <p style="color:#94a3b8; font-size:14px;">Heart items while browsing to save them to your account.</p>
            </div>
        `;
    } else {
        html += `<div style="max-height:360px; overflow-y:auto; padding-right:6px;">`;
        items.forEach(product => {
            const inCart = cart.includes(product.id);
            html += `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; margin-bottom:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; gap:10px;">
                    <div style="display:flex; align-items:center; gap:12px; flex:1; min-width:0;">
                        <div style="width:48px; height:48px; border-radius:8px; overflow:hidden; background:white; display:flex; align-items:center; justify-content:center; border:1px solid #e2e8f0; flex-shrink:0;">
                            ${product.icon}
                        </div>
                        <div style="overflow:hidden;">
                            <div style="font-weight:700; color:#1e293b; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${product.name}</div>
                            <div style="font-size:12px; color:#64748b;">${product.brand} \u2022 <b style="color:#0f172a;">\u20B9${product.price.toLocaleString("en-IN")}</b></div>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                        <button onclick="${inCart ? `removeFromCart(${product.id})` : `addToCart(${product.id})`}; showWishlist();" style="padding:7px 12px; border-radius:6px; border:none; background:${inCart ? '#fee2e2' : '#155eef'}; color:${inCart ? '#dc2626' : 'white'}; font-weight:600; font-size:12px; cursor:pointer;">
                            ${inCart ? 'Remove from Cart' : 'Move to Cart'}
                        </button>
                        <button onclick="toggleWishlist(${product.id}); showWishlist();" style="border:none; background:#fee2e2; color:#ef4444; width:32px; height:32px; border-radius:6px; cursor:pointer; display:flex; align-items:center; justify-content:center;" title="Remove from wishlist">
                            <i class="fa-solid fa-trash-can" style="font-size:12px;"></i>
                        </button>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }

    openModal(html);
}

// ==========================================
// SHOW CART (FULL FUNCTION WITH REMOVE & QUANTITY)
// ==========================================

function showCart() {
    const user = getLoggedInUser();
    const titleText = user && user.name ? `${user.name.split(' ')[0]}'s Cart` : "Shopping Cart";

    let html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-cart-shopping" style="color:#155eef;"></i> ${titleText}
            </h2>
            ${user && user.email
            ? `<span style="font-size:12px; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:4px 10px; border-radius:20px; font-weight:600;"><i class="fa-solid fa-circle-check"></i> ${user.email}</span>`
            : `<span style="font-size:12px; color:#64748b; background:#f1f5f9; padding:4px 10px; border-radius:20px;">Guest Cart</span>`
        }
        </div>
    `;

    if (cart.length === 0) {
        html += `
            <div style="text-align:center; padding:45px 15px;">
                <div style="width:70px; height:70px; background:#eff6ff; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; margin-bottom:15px;">
                    <i class="fa-solid fa-cart-arrow-down" style="font-size:32px; color:#155eef;"></i>
                </div>
                <h3 style="color:#1e293b; margin-bottom:6px; font-size:18px;">Your cart is empty</h3>
                <p style="color:#94a3b8; font-size:14px; margin-bottom:22px;">Add items to your cart to see them here.</p>
                <button onclick="closeModal()" style="background:#155eef; color:white; border:none; padding:12px 28px; border-radius:8px; font-weight:600; cursor:pointer; font-size:14px; box-shadow:0 4px 12px rgba(21,94,239,0.25);">
                    Continue Shopping
                </button>
            </div>
        `;
        openModal(html);
        return;
    }

    // Group items by ID
    const counts = {};
    cart.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
    });

    let total = 0;
    html += `<div style="max-height:360px; overflow-y:auto; padding-right:6px;">`;

    Object.keys(counts).forEach(idStr => {
        const id = parseInt(idStr, 10);
        const qty = counts[id];
        const product = products.find(p => p.id === id);
        if (!product) return;

        const subtotal = product.price * qty;
        total += subtotal;

        html += `
            <div style="display:flex; align-items:center; justify-content:space-between; padding:14px; margin-bottom:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; gap:12px;">
                <div style="display:flex; align-items:center; gap:14px; flex:1; min-width:0;">
                    <div style="width:52px; height:52px; border-radius:8px; overflow:hidden; display:flex; align-items:center; justify-content:center; background:#fff; border:1px solid #e2e8f0; flex-shrink:0;">
                        ${product.icon}
                    </div>
                    <div style="overflow:hidden;">
                        <div style="font-weight:700; color:#1e293b; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${product.name}</div>
                        <div style="font-size:12px; color:#64748b; margin-top:2px;">
                            ${product.brand} \u2022 <b style="color:#0f172a;">\u20B9${product.price.toLocaleString("en-IN")}</b> each
                        </div>
                    </div>
                </div>

                <div style="display:flex; align-items:center; gap:14px; flex-shrink:0;">
                    <!-- Quantity controls -->
                    <div style="display:flex; align-items:center; border:1px solid #cbd5e1; border-radius:8px; background:white; overflow:hidden;">
                        <button onclick="changeCartQuantity(${product.id}, -1)" style="border:none; background:transparent; padding:6px 10px; cursor:pointer; font-weight:bold; color:#475569; font-size:14px;" title="Decrease">\u2212</button>
                        <span style="padding:4px 8px; font-size:13px; font-weight:700; min-width:24px; text-align:center; color:#0f172a;">${qty}</span>
                        <button onclick="changeCartQuantity(${product.id}, 1)" style="border:none; background:transparent; padding:6px 10px; cursor:pointer; font-weight:bold; color:#475569; font-size:14px;" title="Increase">+</button>
                    </div>

                    <!-- Subtotal -->
                    <div style="min-width:90px; text-align:right; font-weight:800; color:#0f172a; font-size:15px;">
                        \u20B9${subtotal.toLocaleString("en-IN")}
                    </div>

                    <!-- Remove Item Button -->
                    <button onclick="removeFromCart(${product.id}); showCart();" style="border:none; background:#fee2e2; color:#ef4444; width:34px; height:34px; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background 0.2s;" title="Remove ${product.name} from cart">
                        <i class="fa-solid fa-trash-can" style="font-size:14px;"></i>
                    </button>
                </div>
            </div>
        `;
    });

    html += `</div>`;

    html += `
        <div style="margin-top:16px; border-top:2px solid #e2e8f0; padding-top:16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px; color:#64748b;">
                <span>Total Items in Cart:</span>
                <b style="color:#1e293b;">${cart.length}</b>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:14px; color:#64748b;">
                <span>Delivery Charges:</span>
                <span style="color:#10b981; font-weight:700;"><i class="fa-solid fa-truck-fast"></i> FREE Delivery</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; padding-top:10px; border-top:1px dashed #cbd5e1;">
                <span style="font-weight:700; color:#1e293b; font-size:16px;">Total Payable:</span>
                <span style="font-weight:800; color:#155eef; font-size:22px;">\u20B9${total.toLocaleString("en-IN")}</span>
            </div>

            <div style="display:flex; gap:12px;">
                <button onclick="clearCart()" style="flex:1; padding:13px; background:#f8fafc; color:#ef4444; border:1px solid #fecaca; border-radius:8px; font-weight:600; cursor:pointer; font-size:14px;">
                    <i class="fa-solid fa-trash-can" style="margin-right:6px;"></i> Clear Cart
                </button>
                <button onclick="checkout()" style="flex:2; padding:13px; background:#155eef; color:white; border:none; border-radius:8px; font-weight:700; cursor:pointer; font-size:15px; box-shadow:0 4px 14px rgba(21,94,239,0.3);">
                    Proceed To Checkout <i class="fa-solid fa-arrow-right" style="margin-left:6px;"></i>
                </button>
            </div>
        </div>
    `;

    openModal(html);
}

// ==========================================
// PRODUCT DETAILS
// ==========================================

function showMainContent() {
    document.getElementById("productPageView").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    window.scrollTo(0, 0);
}

function productDetails(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const inCart = cart.includes(product.id);
    const isWishlisted = wishlist.includes(product.id);

    const discountPercentage = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

    const sameCategory = products.filter(p => p.id !== product.id && p.category === product.category);
    const otherProducts = products.filter(p => p.id !== product.id && p.category !== product.category);
    const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 4);

    const relatedHtml = relatedProducts.map(rel => {
        const relInCart = cart.includes(rel.id);
        const relDiscount = Math.round(((rel.oldPrice - rel.price) / rel.oldPrice) * 100);
        return `
            <div class="product" style="border:1px solid #e2e8f0; border-radius:14px; overflow:hidden; background:#fff; display:flex; flex-direction:column; transition:transform 0.2s, box-shadow 0.2s;">
                <div class="product-image" onclick="productDetails(${rel.id})" style="cursor:pointer; height:180px;">
                    ${rel.icon}
                </div>
                <div class="product-info" style="padding:14px; display:flex; flex-direction:column; gap:6px; flex:1;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="brand" style="font-size:12px; color:#155eef; font-weight:700;">${rel.brand}</span>
                        <span style="font-size:11px; background:#ecfdf5; color:#059669; padding:2px 8px; border-radius:12px; font-weight:700;">${relDiscount}% OFF</span>
                    </div>
                    <h3 onclick="productDetails(${rel.id})" style="cursor:pointer; font-size:16px; margin:0; color:#0f172a;">${rel.name}</h3>
                    <div style="font-size:12px; color:#64748b;">\u2605 ${rel.rating} \u2022 ${rel.category}</div>
                    <div class="price" style="font-size:16px; font-weight:800; color:#0f172a; margin-top:auto;">
                        \u20B9${rel.price.toLocaleString("en-IN")}
                        <span class="old-price" style="font-size:12px;">\u20B9${rel.oldPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <div class="product-buttons" style="margin-top:8px;">
                        <button onclick="productDetails(${rel.id})">View</button>
                        ${relInCart
                ? `<button class="buy in-cart" onclick="removeFromCart(${rel.id}); productDetails(${product.id});" style="background:#fee2e2; color:#dc2626; border:1px solid #fca5a5;">Remove</button>`
                : `<button class="buy" onclick="addToCart(${rel.id}); productDetails(${product.id});">Add To Cart</button>`
            }
                    </div>
                </div>
            </div>
        `;
    }).join("");

    const html = `
        <div class="product-page">
            
            <div class="product-page-back" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <button onclick="showMainContent()">
                    <i class="fa-solid fa-arrow-left"></i> Back to Products
                </button>
                <span style="font-size:13px; color:#64748b; font-weight:600;">
                    Home / ${product.category} / <b style="color:#0f172a;">${product.name}</b>
                </span>
            </div>

            <div class="product-page-layout">
                
                <div class="product-page-image">
                    ${product.icon}
                </div>

                <div class="product-page-info">
                    
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div class="brand-badge">${product.brand}</div>
                        <button onclick="toggleWishlist(${product.id}); productDetails(${product.id});" style="border:1px solid #e2e8f0; background:#fff; padding:8px 14px; border-radius:20px; font-size:13px; font-weight:600; color:${isWishlisted ? '#ef4444' : '#475569'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
                            ${isWishlisted ? '<i class="fa-solid fa-heart" style="color:#ef4444;"></i> Wishlisted' : '<i class="fa-regular fa-heart"></i> Add to Wishlist'}
                        </button>
                    </div>
                    
                    <h1>${product.name}</h1>
                    
                    <div class="rating-badge">
                        \u2605 ${product.rating} <span>(1,245 Ratings) & 134 Reviews</span>
                    </div>

                    <hr>

                    <div class="price-section">
                        <h2>\u20B9${product.price.toLocaleString("en-IN")}</h2>
                        <span class="old-price">\u20B9${product.oldPrice.toLocaleString("en-IN")}</span>
                        <span class="discount">${discountPercentage}% OFF</span>
                    </div>
                    
                    <p class="inclusive-taxes">Inclusive of all taxes</p>

                    <div class="interactive-offers">
                        <div class="offer-card-mini" onclick="openOfferDetailsModal('bank', ${product.price})" style="cursor:pointer;">
                            <div class="offer-icon"><i class="fa-solid fa-tags"></i></div>
                            <div class="offer-content">
                                <h4>Bank Offer</h4>
                                <p>5% Instant Discount up to \u20B95,000 on full swipe. <a href="javascript:void(0)">T&C</a></p>
                            </div>
                        </div>
                        
                        <div class="offer-card-mini" onclick="openOfferDetailsModal('emi', ${product.price})" style="cursor:pointer;">
                            <div class="offer-icon"><i class="fa-solid fa-credit-card"></i></div>
                            <div class="offer-content">
                                <h4>No Cost EMI</h4>
                                <p>5% Cashback up to \u20B95,000 on EMI transactions. <a href="javascript:void(0)">View Plans</a></p>
                            </div>
                        </div>

                        <div class="offer-card-mini" onclick="openWarrantyModal()" style="cursor:pointer;">
                            <div class="offer-icon"><i class="fa-solid fa-shield-halved"></i></div>
                            <div class="offer-content">
                                <h4>Extra Warranty</h4>
                                <p>Get 1 Year Extended Warranty for just \u20B9999. <a href="javascript:void(0)">Know More</a></p>
                            </div>
                        </div>
                    </div>

                    <div class="specifications-section">
                        <h3>Key Specifications</h3>
                        <p>${product.specification}</p>
                    </div>

                    <div class="delivery-check">
                        <h3>Check Delivery Options</h3>
                        <div class="delivery-input-group">
                            <input id="pincode" type="text" maxlength="6" placeholder="Enter Pincode" onkeydown="if(event.key==='Enter'){event.preventDefault();checkDelivery();}">
                            <button onclick="checkDelivery()">Check</button>
                        </div>
                    </div>

                    <div class="product-page-actions">
                        ${inCart
            ? `<button class="add-to-cart-btn" onclick="removeFromCart(${product.id}); productDetails(${product.id});" style="background:#ef4444; color:white;">
                                <i class="fa-solid fa-trash-can" style="margin-right:6px;"></i> Remove from Cart
                               </button>`
            : `<button class="add-to-cart-btn" onclick="addToCart(${product.id}); productDetails(${product.id});">
                                <i class="fa-solid fa-cart-plus" style="margin-right:6px;"></i> Add To Cart
                               </button>`
        }
                        <button class="buy-now-btn" onclick="checkout(${product.id})">
                            <i class="fa-solid fa-bolt"></i> Buy Now
                        </button>
                    </div>

                </div>

            </div>

            <div style="margin-top:40px; padding-top:28px; border-top:2px solid #e2e8f0;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; flex-wrap:wrap; gap:10px;">
                    <div>
                        <p style="font-size:12px; font-weight:700; color:#155eef; text-transform:uppercase; margin:0;">You May Also Like</p>
                        <h2 style="font-size:24px; color:#0f172a; margin:4px 0 0;">Related Products</h2>
                    </div>
                    <button onclick="showMainContent()" class="secondary" style="padding:8px 16px; border-radius:8px; border:1px solid #cbd5e1; background:#f8fafc; font-weight:600; cursor:pointer;">
                        View All Products
                    </button>
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:18px;">
                    ${relatedHtml}
                </div>
            </div>
        </div>
    `;

    document.getElementById("productPageView").innerHTML = html;
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("productPageView").style.display = "block";
    window.scrollTo(0, 0);
}

// ==========================================
// DELIVERY CHECK
// ==========================================

function checkDelivery() {

    const pincode =
        document.getElementById(
            "pincode"
        ).value;

    if (
        /^[0-9]{6}$/.test(pincode)
    ) {

        showToast(
            "Delivery available! Estimated 2-5 days."
        );

    } else {

        showToast(
            "Please enter a valid 6 digit pincode."
        );

    }

}

// ==========================================
// CHECKOUT (WITH STRICT DETAIL VALIDATION)
// ==========================================

let activeCheckoutItems = [];
let isBuyNowCheckout = false;

function buildCartOrderItems() {
    const counts = {};
    cart.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
    });

    const items = [];
    Object.keys(counts).forEach(idStr => {
        const id = parseInt(idStr, 10);
        const qty = counts[id];
        const product = products.find(p => p.id === id);
        if (product) {
            items.push({
                productId: product.id,
                productName: product.name,
                brand: product.brand,
                unitPrice: product.price,
                quantity: qty,
                subtotal: product.price * qty
            });
        }
    });
    return items;
}

function checkout(buyNowProductId = null) {
    if (buyNowProductId !== null && buyNowProductId !== undefined) {
        const product = products.find(p => p.id === buyNowProductId);
        if (!product) {
            showToast("Product not found.");
            return;
        }
        isBuyNowCheckout = true;
        activeCheckoutItems = [{
            productId: product.id,
            productName: product.name,
            brand: product.brand,
            unitPrice: product.price,
            quantity: 1,
            subtotal: product.price
        }];
    } else {
        isBuyNowCheckout = false;
        activeCheckoutItems = buildCartOrderItems();
    }

    if (activeCheckoutItems.length === 0) {
        showToast("Your cart is empty! Please add products before placing an order.");
        return;
    }

    const user = getLoggedInUser();
    const prefillName = user && user.name ? escapeHtml(user.name) : "";
    const prefillEmail = user && user.email ? escapeHtml(user.email) : "";
    const totalAmount = activeCheckoutItems.reduce((sum, item) => sum + item.subtotal, 0);

    const itemsSummaryHtml = activeCheckoutItems.map(item => `
        <div style="display:flex; justify-content:space-between; font-size:13px; color:#334155; padding:4px 0;">
            <span>${escapeHtml(item.productName)} Ãƒ\u2014 ${item.quantity}</span>
            <b>\u20B9${item.subtotal.toLocaleString("en-IN")}</b>
        </div>
    `).join("");

    const html = `
        <h2 style="margin-bottom:14px; color:#0f172a; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-bag-shopping" style="color:#155eef;"></i> Checkout
        </h2>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px; margin-bottom:14px;">
            <div style="font-size:12px; font-weight:700; color:#64748b; text-transform:uppercase; margin-bottom:6px;">Order Summary</div>
            ${itemsSummaryHtml}
            <div style="display:flex; justify-content:space-between; border-top:1px dashed #cbd5e1; margin-top:8px; padding-top:8px; font-size:15px;">
                <span style="font-weight:700; color:#0f172a;">Total Payable</span>
                <b style="color:#155eef;">\u20B9${totalAmount.toLocaleString("en-IN")}</b>
            </div>
        </div>

        <form id="checkoutForm" class="form" onsubmit="event.preventDefault(); placeOrder();" novalidate>
            <div>
                <input
                    id="checkoutName"
                    type="text"
                    placeholder="Full Name *"
                    value="${prefillName}"
                    oninput="clearFieldError(this, 'err_checkoutName')"
                    required
                >
                <small id="err_checkoutName" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <div>
                <input
                    id="checkoutMobile"
                    type="tel"
                    maxlength="10"
                    placeholder="10-Digit Mobile Number *"
                    oninput="clearFieldError(this, 'err_checkoutMobile')"
                    required
                >
                <small id="err_checkoutMobile" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <div>
                <input
                    id="checkoutEmail"
                    type="email"
                    placeholder="Email Address *"
                    value="${prefillEmail}"
                    oninput="clearFieldError(this, 'err_checkoutEmail')"
                    required
                >
                <small id="err_checkoutEmail" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <div>
                <input
                    id="checkoutAddress"
                    type="text"
                    placeholder="Full Delivery Address (House No, Street, City) *"
                    oninput="clearFieldError(this, 'err_checkoutAddress')"
                    required
                >
                <small id="err_checkoutAddress" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <div>
                <input
                    id="checkoutPincode"
                    type="text"
                    maxlength="6"
                    placeholder="6-Digit Pincode *"
                    oninput="clearFieldError(this, 'err_checkoutPincode')"
                    required
                >
                <small id="err_checkoutPincode" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <input
                id="checkoutCoupon"
                type="text"
                placeholder="Coupon Code (Optional)"
            >

            <div>
                <select id="checkoutPayment" onchange="clearFieldError(this, 'err_checkoutPayment')" required>
                    <option value="">-- Select Payment Method * --</option>
                    <option value="Online Payment">Online Payment</option>
                    <option value="Credit / Debit Card">Credit / Debit Card</option>
                    <option value="UPI">UPI</option>
                    <option value="EMI">EMI</option>
                    <option value="Cash On Delivery">Cash On Delivery</option>
                </select>
                <small id="err_checkoutPayment" style="display:none; color:#dc2626; font-size:12px; margin-top:4px;"></small>
            </div>

            <p>
                <i class="fa-regular fa-credit-card"></i> Bank Offer:
                Get additional discount with selected bank cards.
            </p>

            <div id="checkoutError" style="display:none; background:#fef2f2; border:1.5px solid #ef4444; color:#dc2626; padding:11px 13px; border-radius:8px; font-size:13px; font-weight:700;"></div>

            <button id="placeOrderBtn" type="submit">
                <i class="fa-solid fa-lock" style="margin-right:6px;"></i> Place Order
            </button>
        </form>
    `;

    openModal(html);
}

// ==========================================
// PLACE ORDER (VALIDATED + SAVED TO BACKEND & MY ORDERS)
// ==========================================

function clearFieldError(inputEl, errId) {
    if (inputEl) {
        inputEl.style.borderColor = "";
        inputEl.style.background = "";
    }
    const errSpan = document.getElementById(errId);
    if (errSpan) {
        errSpan.style.display = "none";
        errSpan.innerText = "";
    }
    const errBox = document.getElementById("checkoutError");
    if (errBox) {
        errBox.style.display = "none";
    }
}

function setFieldError(inputEl, errId, msg) {
    if (inputEl) {
        inputEl.style.borderColor = "#ef4444";
        inputEl.style.background = "#fef2f2";
    }
    const errSpan = document.getElementById(errId);
    if (errSpan) {
        errSpan.innerText = msg;
        errSpan.style.display = "block";
    }
}

function showCheckoutError(msg, inputEl) {
    const errBox = document.getElementById("checkoutError");
    if (errBox) {
        errBox.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${escapeHtml(msg)}`;
        errBox.style.display = "block";
        errBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    if (inputEl) {
        inputEl.style.borderColor = "#ef4444";
        inputEl.style.background = "#fef2f2";
        inputEl.focus();
    }
    showToast(msg);
    return false;
}

async function placeOrder() {
    if (!activeCheckoutItems || activeCheckoutItems.length === 0) {
        showToast("Your cart is empty! Cannot place order.");
        return false;
    }

    const nameEl = document.getElementById("checkoutName");
    const mobileEl = document.getElementById("checkoutMobile");
    const emailEl = document.getElementById("checkoutEmail");
    const addressEl = document.getElementById("checkoutAddress");
    const pincodeEl = document.getElementById("checkoutPincode");
    const couponEl = document.getElementById("checkoutCoupon");
    const paymentEl = document.getElementById("checkoutPayment");
    const btn = document.getElementById("placeOrderBtn");

    if (!nameEl || !mobileEl || !emailEl || !addressEl || !pincodeEl || !paymentEl) {
        return showCheckoutError("Please fill up data first!", null);
    }

    [
        [nameEl, "err_checkoutName"],
        [mobileEl, "err_checkoutMobile"],
        [emailEl, "err_checkoutEmail"],
        [addressEl, "err_checkoutAddress"],
        [pincodeEl, "err_checkoutPincode"],
        [paymentEl, "err_checkoutPayment"]
    ].forEach(([el, errId]) => clearFieldError(el, errId));

    const customerName = nameEl.value.trim();
    const mobileNumber = mobileEl.value.trim();
    const email = emailEl.value.trim();
    const deliveryAddress = addressEl.value.trim();
    const pincode = pincodeEl.value.trim();
    const couponCode = couponEl ? couponEl.value.trim() : "";
    const paymentMethod = paymentEl.value.trim();

    const missingFields = [];
    if (!customerName) {
        setFieldError(nameEl, "err_checkoutName", "Full Name is required.");
        missingFields.push(nameEl);
    }
    if (!mobileNumber) {
        setFieldError(mobileEl, "err_checkoutMobile", "Mobile Number is required.");
        missingFields.push(mobileEl);
    }
    if (!email) {
        setFieldError(emailEl, "err_checkoutEmail", "Email Address is required.");
        missingFields.push(emailEl);
    }
    if (!deliveryAddress) {
        setFieldError(addressEl, "err_checkoutAddress", "Delivery Address is required.");
        missingFields.push(addressEl);
    }
    if (!pincode) {
        setFieldError(pincodeEl, "err_checkoutPincode", "Pincode is required.");
        missingFields.push(pincodeEl);
    }
    if (!paymentMethod) {
        setFieldError(paymentEl, "err_checkoutPayment", "Payment Method is required.");
        missingFields.push(paymentEl);
    }

    if (missingFields.length > 0) {
        return showCheckoutError(
            "Please fill up data first! All required fields (*) must be filled before placing your order.",
            missingFields[0]
        );
    }

    if (customerName.length < 2) {
        setFieldError(nameEl, "err_checkoutName", "Enter at least 2 characters.");
        return showCheckoutError("Please enter your full name (at least 2 characters).", nameEl);
    }
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
        setFieldError(mobileEl, "err_checkoutMobile", "Enter a valid 10-digit mobile number.");
        return showCheckoutError("Please enter a valid 10-digit mobile number.", mobileEl);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, "err_checkoutEmail", "Enter a valid email address.");
        return showCheckoutError("Please enter a valid email address.", emailEl);
    }
    if (deliveryAddress.length < 5) {
        setFieldError(addressEl, "err_checkoutAddress", "Enter complete delivery address (at least 5 characters).");
        return showCheckoutError("Please enter your complete delivery address.", addressEl);
    }
    if (!/^[0-9]{6}$/.test(pincode)) {
        setFieldError(pincodeEl, "err_checkoutPincode", "Enter a valid 6-digit pincode.");
        return showCheckoutError("Please enter a valid 6-digit pincode.", pincodeEl);
    }

    const errBox = document.getElementById("checkoutError");
    if (errBox) errBox.style.display = "none";

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Placing Order...`;
    }

    const user = getLoggedInUser();
    const payload = {
        userId: user && user.id ? user.id : null,
        customerName,
        mobileNumber,
        email: email.toLowerCase(),
        deliveryAddress,
        pincode,
        couponCode: couponCode || null,
        paymentMethod,
        items: activeCheckoutItems.map(item => ({
            productId: item.productId,
            productName: item.productName,
            brand: item.brand,
            unitPrice: item.unitPrice,
            quantity: item.quantity
        }))
    };

    let confirmedOrder = null;
    let savedOffline = false;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        const res = await fetch(API_ORDERS_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        const result = await res.json();
        if (!res.ok || !result.success) {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = `<i class="fa-solid fa-lock" style="margin-right:6px;"></i> Place Order`;
            }
            return showCheckoutError(result.message || "Unable to place order. Please check your details.", null);
        }

        confirmedOrder = result.data;
    } catch (e) {
        savedOffline = true;
        const totalAmount = activeCheckoutItems.reduce((sum, item) => sum + item.subtotal, 0);
        confirmedOrder = {
            orderCode: "EM" + Date.now(),
            userId: payload.userId,
            customerName,
            mobileNumber,
            email: payload.email,
            deliveryAddress,
            pincode,
            couponCode: payload.couponCode,
            paymentMethod,
            totalAmount,
            status: "Confirmed",
            createdAt: new Date().toISOString(),
            items: activeCheckoutItems
        };
    }

    saveLocalOrder(confirmedOrder);

    if (!isBuyNowCheckout) {
        cart = [];
        saveData();
    }
    displayProducts();

    const totalDisplay = Number(confirmedOrder.totalAmount || 0).toLocaleString("en-IN");

    const html = `
        <div style="text-align:center; padding:25px 15px;">
            <h1 style="margin-bottom:8px;">
                <i class="fa-solid fa-circle-check" style="color: #10b981; font-size:48px;"></i>
            </h1>

            <h2 style="color:#0f172a; margin-bottom:6px;">Order Confirmed!</h2>
            <p style="color:#64748b; font-size:14px; margin-bottom:16px;">
                Your order has been placed successfully${savedOffline ? " (Saved Locally)" : ""}.
            </p>

            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px; text-align:left; font-size:13px; color:#334155; margin-bottom:18px; line-height:1.7;">
                <div><b>Order ID:</b> #${escapeHtml(confirmedOrder.orderCode)}</div>
                <div><b>Total Paid:</b> \u20B9${totalDisplay}</div>
                <div><b>Payment Method:</b> ${escapeHtml(confirmedOrder.paymentMethod)}</div>
                <div><b>Deliver To:</b> ${escapeHtml(confirmedOrder.customerName)}, ${escapeHtml(confirmedOrder.deliveryAddress)} - ${escapeHtml(confirmedOrder.pincode)}</div>
                <div><b>Expected Delivery:</b> 2-5 Business Days</div>
            </div>

            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                <button
                    onclick="showMyOrders()"
                    style="padding:12px 22px; background:#0f172a; color:white; border:none; border-radius:8px; font-weight:600; cursor:pointer;"
                >
                    <i class="fa-solid fa-box-open" style="margin-right:6px;"></i> View My Orders
                </button>
                <button
                    onclick="closeModal()"
                    style="padding:12px 22px; background:#155eef; color:white; border:none; border-radius:8px; font-weight:600; cursor:pointer;"
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    `;

    openModal(html);
}

// ==========================================
// LOGIN
// ==========================================
// BACKEND API & AUTHENTICATION
// ==========================================

const API_AUTH_URL = "http://localhost:8080/api/auth";
const API_ORDERS_URL = "http://localhost:8080/api/orders";

let otpTimerInterval = null;

// Check user state on startup
function getLoggedInUser() {
    try {
        const stored = localStorage.getItem("electromart_user");
        return stored ? JSON.parse(stored) : null;
    } catch (e) {
        return null;
    }
}

function updateAuthUI() {
    loadUserCart();
    displayProducts();
    const user = getLoggedInUser();
    const btnText = document.getElementById("accountBtnText");
    const accountBtn = document.getElementById("accountBtn");

    if (btnText && accountBtn) {
        if (user && user.name) {
            const firstName = user.name.split(" ")[0];
            btnText.innerHTML = `Hi, ${firstName} <span style="display:inline-block;width:8px;height:8px;background:#10b981;border-radius:50%;margin-left:4px;" title="Active"></span>`;
            accountBtn.title = `Logged in as ${user.email}`;
            accountBtn.style.borderColor = "#10b981";
        } else {
            btnText.innerText = "Account";
            accountBtn.title = "Sign In / Register";
            accountBtn.style.borderColor = "";
        }
    }
}

// Auto-sync login status across tabs and page focus
window.addEventListener("storage", updateAuthUI);
window.addEventListener("focus", updateAuthUI);
document.addEventListener("DOMContentLoaded", updateAuthUI);

function handleAccountClick() {
    const user = getLoggedInUser();
    if (user) {
        openProfileModal(user);
    } else {
        // Direct to dedicated full login & register portal
        window.location.href = "login.html";
    }
}

function openProfileModal(user) {
    const initials = user.name ? user.name.charAt(0).toUpperCase() : "U";
    const memberSince = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Active Member";

    const html = `
        <div class="profile-card">
            <div class="profile-avatar">${initials}</div>
            <div class="profile-info">
                <h3>${user.name}</h3>
                <p style="color:#64748b; font-size:14px; margin-bottom:6px;">${user.email}</p>
                <span class="auth-badge"><i class="fa-solid fa-circle-check" style="color:#10b981; margin-right:5px;"></i> Verified Account</span>
                <p style="font-size:12px; color:#94a3b8; margin-top:8px;">Member Since: ${memberSince}</p>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px; max-width:320px; margin:0 auto;">
                <button onclick="showMyOrders()" class="secondary" style="height:44px; font-size:14px;">
                    <i class="fa-solid fa-box-open"></i> My Orders
                </button>
                <button onclick="showWishlist()" class="secondary" style="height:44px; font-size:14px;">
                    <i class="fa-regular fa-heart"></i> My Wishlist
                </button>
                <button onclick="showCart()" class="secondary" style="height:44px; font-size:14px;">
                    <i class="fa-solid fa-cart-shopping"></i> My Cart
                </button>
                <button onclick="logout()" style="height:44px; font-size:14px; background:#ef4444; color:white; border:none; margin-top:10px;">
                    <i class="fa-solid fa-right-from-bracket"></i> Sign Out
                </button>
            </div>
        </div>
    `;

    openModal(html);
}

async function showMyOrders(activeTab = "mine") {
    const user = getLoggedInUser();
    const isAllTab = activeTab === "all";
    const titleText = isAllTab
        ? "All User Orders"
        : (user && user.name ? `${escapeHtml(user.name.split(' ')[0])}'s Orders` : "My Orders");

    const buildHeaderHtml = () => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-box-open" style="color:#155eef;"></i> ${titleText}
            </h2>
            ${user ? `<button onclick="openProfileModal(getLoggedInUser())" class="secondary" style="padding:6px 12px; font-size:12px; border-radius:6px;">
                <i class="fa-solid fa-arrow-left"></i> Back to Account
            </button>` : ""}
        </div>
        <div style="display:flex; gap:8px; margin-bottom:16px;">
            <button onclick="showMyOrders('mine')" style="flex:1; padding:9px 12px; border-radius:8px; border:1px solid ${!isAllTab ? '#155eef' : '#cbd5e1'}; background:${!isAllTab ? '#155eef' : '#f8fafc'}; color:${!isAllTab ? '#ffffff' : '#334155'}; font-weight:700; font-size:13px; cursor:pointer;">
                <i class="fa-solid fa-user"></i> My Orders
            </button>
            <button onclick="showMyOrders('all')" style="flex:1; padding:9px 12px; border-radius:8px; border:1px solid ${isAllTab ? '#155eef' : '#cbd5e1'}; background:${isAllTab ? '#155eef' : '#f8fafc'}; color:${isAllTab ? '#ffffff' : '#334155'}; font-weight:700; font-size:13px; cursor:pointer;">
                <i class="fa-solid fa-users"></i> All User Orders
            </button>
        </div>
    `;

    openModal(`
        ${buildHeaderHtml()}
        <div style="text-align:center; padding:35px 15px; color:#64748b;">
            <i class="fa-solid fa-spinner fa-spin" style="font-size:24px; color:#155eef; margin-bottom:10px;"></i>
            <p style="margin:0;">Loading orders...</p>
        </div>
    `);

    const localOrders = isAllTab ? getAllLocalOrders() : getLocalOrders();
    let backendOrders = [];

    if (isAllTab) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2500);
            const res = await fetch(`${API_ORDERS_URL}/all`, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (res.ok) {
                const result = await res.json();
                if (result.success && Array.isArray(result.data)) {
                    backendOrders = result.data;
                }
            }
        } catch (e) {
            // Fall back silently to local orders when backend is offline
        }
    } else if (user && (user.id || user.email)) {
        try {
            const params = new URLSearchParams();
            if (user.id) params.append("userId", user.id);
            if (user.email) params.append("email", user.email);

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2500);
            const res = await fetch(`${API_ORDERS_URL}?${params.toString()}`, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (res.ok) {
                const result = await res.json();
                if (result.success && Array.isArray(result.data)) {
                    backendOrders = result.data;
                }
            }
        } catch (e) {
            // Fall back silently to local orders when backend is offline
        }
    }

    const mergedMap = new Map();
    [...backendOrders, ...localOrders].forEach(order => {
        if (order && order.orderCode && !mergedMap.has(order.orderCode)) {
            mergedMap.set(order.orderCode, order);
        }
    });

    const ordersList = Array.from(mergedMap.values()).sort((a, b) => {
        const da = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const db = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return db - da;
    });

    let html = buildHeaderHtml();

    if (ordersList.length === 0) {
        html += `
            <div style="text-align:center; padding:45px 15px;">
                <i class="fa-solid fa-box" style="font-size:38px; color:#94a3b8; margin-bottom:12px;"></i>
                <h3 style="color:#1e293b; margin-bottom:6px; font-size:18px;">${isAllTab ? "No user orders found yet" : "No orders placed yet"}</h3>
                <p style="color:#94a3b8; font-size:14px; margin-bottom:18px;">Once an order is placed, it will appear right here.</p>
                <button onclick="closeModal()" style="background:#155eef; color:white; border:none; padding:10px 22px; border-radius:8px; font-weight:600; cursor:pointer;">
                    Start Shopping
                </button>
            </div>
        `;
        openModal(html);
        return;
    }

    html += `<div style="max-height:400px; overflow-y:auto; padding-right:6px;">`;
    ordersList.forEach(order => {
        const dateStr = order.createdAt ? new Date(order.createdAt).toLocaleString() : "Just now";
        const itemsHtml = (order.items || []).map(item => `
            <div style="display:flex; justify-content:space-between; font-size:13px; color:#334155; padding:4px 0;">
                <span>${escapeHtml(item.productName)} <span style="color:#64748b;">Ãƒ\u2014 ${item.quantity}</span></span>
                <b>\u20B9${Number(item.subtotal || (item.unitPrice * item.quantity)).toLocaleString("en-IN")}</b>
            </div>
        `).join("");

        html += `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px; margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; border-bottom:1px solid #e2e8f0; padding-bottom:8px; margin-bottom:10px;">
                    <div>
                        <span style="font-weight:800; color:#0f172a; font-size:14px;">Order #${escapeHtml(order.orderCode)}</span>
                        <div style="font-size:11px; color:#64748b;">${dateStr}${order.email ? ` \u2022 <b style="color:#334155;">${escapeHtml(order.email)}</b>` : ""}</div>
                    </div>
                    <span style="font-size:12px; font-weight:700; color:#059669; background:#ecfdf5; border:1px solid #a7f3d0; padding:3px 10px; border-radius:20px;">
                        <i class="fa-solid fa-circle-check"></i> ${escapeHtml(order.status || "Confirmed")}
                    </span>
                </div>

                <div style="margin-bottom:10px;">${itemsHtml}</div>

                <div style="font-size:12px; color:#64748b; background:white; border:1px solid #e2e8f0; border-radius:8px; padding:8px 10px; margin-bottom:10px; line-height:1.5;">
                    <div><b>Customer:</b> ${escapeHtml(order.customerName)} (${escapeHtml(order.mobileNumber)})</div>
                    <div><b>Address:</b> ${escapeHtml(order.deliveryAddress)} - ${escapeHtml(order.pincode)}</div>
                    <div><b>Payment:</b> ${escapeHtml(order.paymentMethod)}${order.couponCode ? ` \u2022 <b>Coupon:</b> ${escapeHtml(order.couponCode)}` : ""}</div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; font-size:14px;">
                    <span style="color:#64748b; font-weight:600;">Total Paid</span>
                    <span style="font-weight:800; color:#155eef; font-size:16px;">\u20B9${Number(order.totalAmount || 0).toLocaleString("en-IN")}</span>
                </div>
            </div>
        `;
    });
    html += `</div>`;

    openModal(html);
}

function logout() {
    localStorage.removeItem("electromart_user");
    loadUserCart();
    displayProducts();
    updateAuthUI();
    closeModal();
    showToast("Signed out successfully!");
}

// ==========================================
// LOGIN MODAL
// ==========================================

function openLogin() {
    const html = `
        <div class="auth-container">
            <div class="auth-banner">
                <div>
                    <h2 style="color:white; font-size:32px; margin-bottom:15px; text-align:left;">Welcome to ElectroMart</h2>
                    <p style="color:#bfdbfe; font-size:16px; line-height:1.6;">Discover the best electronics, gadgets, and unbeatable deals today.</p>
                </div>
            </div>
            <div class="auth-form-wrapper">
                <h2 style="font-size:28px; text-align:left; margin-bottom:8px; color:#1e293b;">Sign In</h2>
                <p class="auth-subtitle">Welcome back! Please enter your details.</p>
                
                <div class="form" style="gap:14px;" onkeydown="if(event.key==='Enter') login()">
                    <div class="input-group">
                        <label>Email Address</label>
                        <input type="email" id="loginEmail" placeholder="Enter your email" required autofocus>
                    </div>
                    
                    <div class="input-group">
                        <label>Password</label>
                        <input type="password" id="loginPassword" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" required>
                    </div>

                    <div class="auth-options">
                        <label><input type="checkbox" id="rememberMe" style="width:auto; height:auto; margin-right:8px;"> Remember me</label>
                        <a href="#" class="forgot-password" onclick="openForgotPassword()">Forgot Password?</a>
                    </div>

                    <button id="loginSubmitBtn" onclick="login()">Sign In</button>
                    
                    <button class="secondary" onclick="register()" style="display:flex; align-items:center; justify-content:center; gap:10px;">
                        Create New Account
                    </button>

                    <p class="auth-switch">Don't have an account? <a href="#" onclick="register()">Sign up for free</a></p>
                    <p style="text-align:center; font-size:12px; margin-top:5px;">
                        <a href="login.html" style="color:#2563eb; text-decoration:none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open Full Login Portal</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    openModal(html);
}

async function login() {
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const submitBtn = document.getElementById("loginSubmitBtn");

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email) {
        showToast("Please enter your email address.");
        emailInput.focus();
        return;
    }

    if (!password) {
        showToast("Please enter your password.");
        passwordInput.focus();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Signing in...";

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);
        const response = await fetch(`${API_AUTH_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        const result = await response.json();

        if (response.ok && result.success) {
            localStorage.setItem("electromart_user", JSON.stringify(result.data));
            updateAuthUI();
            closeModal();
            showToast(`Welcome back, ${result.data.name}!`);
        } else {
            showToast(result.message || "Invalid email or password.");
        }
    } catch (error) {
        console.warn("Backend offline, signing in locally:", error);
        const userName = email.split('@')[0] || "ElectroMart User";
        const capitalizedName = userName.charAt(0).toUpperCase() + userName.slice(1);
        const userObj = {
            id: Date.now(),
            name: capitalizedName,
            email: email,
            role: "Customer",
            createdAt: new Date().toISOString()
        };
        localStorage.setItem("electromart_user", JSON.stringify(userObj));
        updateAuthUI();
        closeModal();
        showToast(`Welcome back, ${capitalizedName}! (Offline Mode)`);
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Sign In";
        }
    }
}

// ==========================================
// REGISTER MODAL
// ==========================================

function register() {
    const html = `
        <div class="auth-container">
            <div class="auth-banner signup-banner">
                <div>
                    <h2 style="color:white; font-size:32px; margin-bottom:15px; text-align:left;">Join ElectroMart</h2>
                    <p style="color:#bfdbfe; font-size:16px; line-height:1.6;">Sign up now to get exclusive access to sales and new products.</p>
                </div>
            </div>
            <div class="auth-form-wrapper">
                <h2 style="font-size:28px; text-align:left; margin-bottom:8px; color:#1e293b;">Create Account</h2>
                <p class="auth-subtitle">Enter your details to get started with OTP verification.</p>
                
                <div class="form" style="gap:14px;" onkeydown="if(event.key==='Enter') sendRegistrationOTP()">
                    <div class="input-group">
                        <label>Full Name</label>
                        <input type="text" id="regName" placeholder="John Doe" required autofocus>
                    </div>

                    <div class="input-group">
                        <label>Email Address</label>
                        <input type="email" id="regEmail" placeholder="Enter your email" required>
                    </div>
                    
                    <div class="input-group">
                        <label>Password</label>
                        <input type="password" id="regPassword" placeholder="Create a password (min 6 characters)" required>
                    </div>

                    <button id="regSubmitBtn" onclick="sendRegistrationOTP()" style="margin-top:10px;">
                        <i class="fa-solid fa-paper-plane" style="margin-right:8px;"></i> Register & Send OTP
                    </button>

                    <p class="auth-switch">Already have an account? <a href="#" onclick="openLogin()">Sign in</a></p>
                </div>
            </div>
        </div>
    `;

    openModal(html);
}

// ==========================================
// SEND REGISTRATION OTP
// ==========================================

async function sendRegistrationOTP() {
    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const passwordInput = document.getElementById("regPassword");
    const submitBtn = document.getElementById("regSubmitBtn");

    if (!nameInput || !emailInput || !passwordInput) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!name) {
        showToast("Please enter your full name.");
        nameInput.focus();
        return;
    }

    if (!email || !email.includes("@")) {
        showToast("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    if (!password || password.length < 6) {
        showToast("Password must be at least 6 characters long.");
        passwordInput.focus();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Sending OTP...";

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);
        const response = await fetch(`${API_AUTH_URL}/send-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, purpose: "REGISTRATION" }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        const result = await response.json();

        if (response.ok && result.success) {
            showToast("OTP sent successfully to " + email);
            openOtpModal(name, email, password, result.data?.debugOtp);
        } else {
            showToast(result.message || "Failed to send OTP.");
            submitBtn.disabled = false;
            submitBtn.innerText = "Register & Send OTP";
        }
    } catch (error) {
        console.warn("Backend offline, generating local OTP:", error);
        showToast("Backend offline: Generated Demo OTP 123456");
        openOtpModal(name, email, password, "123456");
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "Register & Send OTP";
    }
}

// ==========================================
// OTP VERIFICATION MODAL
// ==========================================

function openOtpModal(name, email, password, debugOtp) {
    if (otpTimerInterval) clearInterval(otpTimerInterval);

    let timeLeft = 60;

    const html = `
        <div class="auth-container">
            <div class="auth-banner signup-banner">
                <div>
                    <h2 style="color:white; font-size:32px; margin-bottom:15px; text-align:left;">Security Verification</h2>
                    <p style="color:#bfdbfe; font-size:16px; line-height:1.6;">We've sent a 6-digit code to protect your ElectroMart account.</p>
                </div>
            </div>
            <div class="auth-form-wrapper">
                <h2 style="font-size:26px; text-align:left; margin-bottom:6px; color:#1e293b;">Enter OTP Code</h2>
                <div class="auth-badge">
                    <i class="fa-regular fa-envelope" style="margin-right:6px;"></i> ${email}
                </div>
                <p class="auth-subtitle" style="margin-bottom:20px;">Please enter the 6-digit verification code sent to your email.</p>
                
                <div class="form" style="gap:16px;" onkeydown="if(event.key==='Enter') submitRegistration('${escapeQuotes(name)}', '${escapeQuotes(email)}', '${escapeQuotes(password)}')">
                    <div class="input-group">
                        <label>6-Digit OTP</label>
                        <input type="text" id="otpCodeInput" class="otp-display-input" maxlength="6" placeholder="------" autofocus>
                        <div class="otp-timer">
                            <span id="timerText">Resend code in <b id="countdown">60</b>s</span>
                            <a id="resendLink" style="display:none;" onclick="resendRegistrationOtp('${escapeQuotes(email)}')">Resend OTP</a>
                        </div>
                    </div>

                    ${debugOtp ? `<div style="padding:8px 12px; background:#fef3c7; border:1px solid #fde68a; border-radius:8px; font-size:12px; color:#92400e;"><b>Dev Hint:</b> OTP code is <b>${debugOtp}</b> (Enter this code above)</div>` : ''}

                    <button id="verifySubmitBtn" onclick="submitRegistration('${escapeQuotes(name)}', '${escapeQuotes(email)}', '${escapeQuotes(password)}')">
                        Verify & Create Account
                    </button>

                    <button class="secondary" onclick="register()">
                        Change Details
                    </button>
                </div>
            </div>
        </div>
    `;

    openModal(html);

    // Focus input
    setTimeout(() => {
        const inp = document.getElementById("otpCodeInput");
        if (inp) inp.focus();
    }, 100);

    // Countdown Timer
    otpTimerInterval = setInterval(() => {
        timeLeft--;
        const countdownEl = document.getElementById("countdown");
        if (countdownEl) countdownEl.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(otpTimerInterval);
            const timerText = document.getElementById("timerText");
            const resendLink = document.getElementById("resendLink");
            if (timerText) timerText.style.display = "none";
            if (resendLink) resendLink.style.display = "inline";
        }
    }, 1000);
}

function escapeQuotes(str) {
    return (str || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

async function resendRegistrationOtp(email) {
    try {
        const res = await fetch(`${API_AUTH_URL}/send-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, purpose: "REGISTRATION" })
        });
        const result = await res.json();
        if (result.success) {
            showToast("New OTP sent to " + email);
            const timerText = document.getElementById("timerText");
            const resendLink = document.getElementById("resendLink");
            if (timerText) {
                timerText.style.display = "inline";
                timerText.innerHTML = `Resend code in <b id="countdown">60</b>s`;
            }
            if (resendLink) resendLink.style.display = "none";
        } else {
            showToast(result.message || "Failed to resend OTP.");
        }
    } catch (e) {
        showToast("New Offline OTP: 123456");
    }
}

async function submitRegistration(name, email, password) {
    const otpInput = document.getElementById("otpCodeInput");
    const submitBtn = document.getElementById("verifySubmitBtn");

    if (!otpInput) return;
    const otp = otpInput.value.trim();

    if (!otp || otp.length !== 6) {
        showToast("Please enter the complete 6-digit OTP code.");
        otpInput.focus();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Verifying & Creating Account...";

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);
        const response = await fetch(`${API_AUTH_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, otp }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        const result = await response.json();

        if (response.ok && result.success) {
            if (otpTimerInterval) clearInterval(otpTimerInterval);
            localStorage.setItem("electromart_user", JSON.stringify(result.data));
            updateAuthUI();
            closeModal();
            showToast("Registration successful! Welcome to ElectroMart!");
        } else {
            showToast(result.message || "OTP verification failed.");
            submitBtn.disabled = false;
            submitBtn.innerText = "Verify & Create Account";
        }
    } catch (error) {
        console.warn("Backend offline, completing local registration:", error);
        if (otpTimerInterval) clearInterval(otpTimerInterval);
        const userObj = {
            id: Date.now(),
            name: name,
            email: email,
            role: "Customer",
            createdAt: new Date().toISOString()
        };
        localStorage.setItem("electromart_user", JSON.stringify(userObj));
        updateAuthUI();
        closeModal();
        showToast(`Registration successful! Welcome, ${name}!`);
    }
}

// ==========================================
// FORGOT PASSWORD
// ==========================================

function openForgotPassword() {
    const html = `
        <div class="auth-container">
            <div class="auth-banner">
                <div>
                    <h2 style="color:white; font-size:32px; margin-bottom:15px; text-align:left;">Reset Password</h2>
                    <p style="color:#bfdbfe; font-size:16px; line-height:1.6;">Don't worry, we'll help you securely recover access to your account.</p>
                </div>
            </div>
            <div class="auth-form-wrapper">
                <h2 style="font-size:28px; text-align:left; margin-bottom:8px; color:#1e293b;">Forgot Password</h2>
                <p class="auth-subtitle">Enter your registered email address to receive an OTP.</p>
                
                <div class="form" style="gap:14px;" onkeydown="if(event.key==='Enter') sendForgotOtp()">
                    <div class="input-group">
                        <label>Registered Email Address</label>
                        <input type="email" id="forgotEmail" placeholder="Enter your email" required autofocus>
                    </div>

                    <button id="forgotSubmitBtn" onclick="sendForgotOtp()">
                        <i class="fa-solid fa-paper-plane" style="margin-right:8px;"></i> Send Reset OTP
                    </button>

                    <p class="auth-switch">Remembered password? <a href="#" onclick="openLogin()">Sign in</a></p>
                </div>
            </div>
        </div>
    `;

    openModal(html);
}

async function sendForgotOtp() {
    const emailInput = document.getElementById("forgotEmail");
    const submitBtn = document.getElementById("forgotSubmitBtn");

    if (!emailInput) return;
    const email = emailInput.value.trim();

    if (!email) {
        showToast("Please enter your email.");
        emailInput.focus();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Sending Reset OTP...";

    try {
        const response = await fetch(`${API_AUTH_URL}/send-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, purpose: "PASSWORD_RESET" })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast("Reset OTP sent to " + email);
            openResetPasswordModal(email, result.data?.debugOtp);
        } else {
            showToast(result.message || "Email not registered.");
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Reset OTP";
        }
    } catch (e) {
        showToast("Backend connection error.");
        submitBtn.disabled = false;
        submitBtn.innerText = "Send Reset OTP";
    }
}

function openResetPasswordModal(email, debugOtp) {
    const html = `
        <div class="auth-container">
            <div class="auth-banner">
                <div>
                    <h2 style="color:white; font-size:32px; margin-bottom:15px; text-align:left;">Set New Password</h2>
                    <p style="color:#bfdbfe; font-size:16px; line-height:1.6;">Enter the OTP code received and choose your new password.</p>
                </div>
            </div>
            <div class="auth-form-wrapper">
                <h2 style="font-size:28px; text-align:left; margin-bottom:8px; color:#1e293b;">Reset Password</h2>
                <div class="auth-badge">${email}</div>
                
                <div class="form" style="gap:14px;">
                    <div class="input-group">
                        <label>6-Digit OTP</label>
                        <input type="text" id="resetOtpInput" class="otp-display-input" maxlength="6" placeholder="------" autofocus>
                    </div>

                    <div class="input-group">
                        <label>New Password</label>
                        <input type="password" id="resetNewPassword" placeholder="Minimum 6 characters" required>
                    </div>

                    ${debugOtp ? `<div style="padding:8px 12px; background:#fef3c7; border:1px solid #fde68a; border-radius:8px; font-size:12px; color:#92400e;"><b>Dev Hint:</b> Reset OTP is <b>${debugOtp}</b></div>` : ''}

                    <button id="resetSubmitBtn" onclick="submitPasswordReset('${escapeQuotes(email)}')">
                        Confirm & Reset Password
                    </button>

                    <p class="auth-switch"><a href="#" onclick="openLogin()">Back to Sign In</a></p>
                </div>
            </div>
        </div>
    `;

    openModal(html);
}

async function submitPasswordReset(email) {
    const otpInput = document.getElementById("resetOtpInput");
    const newPassInput = document.getElementById("resetNewPassword");
    const submitBtn = document.getElementById("resetSubmitBtn");

    if (!otpInput || !newPassInput) return;
    const otp = otpInput.value.trim();
    const newPassword = newPassInput.value;

    if (!otp || otp.length !== 6) {
        showToast("Please enter the 6-digit OTP code.");
        otpInput.focus();
        return;
    }

    if (!newPassword || newPassword.length < 6) {
        showToast("New password must be at least 6 characters.");
        newPassInput.focus();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Resetting Password...";

    try {
        const response = await fetch(`${API_AUTH_URL}/reset-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp, newPassword })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast("Password reset successfully! Please sign in.");
            openLogin();
        } else {
            showToast(result.message || "Failed to reset password.");
            submitBtn.disabled = false;
            submitBtn.innerText = "Confirm & Reset Password";
        }
    } catch (e) {
        showToast("Backend connection error.");
        submitBtn.disabled = false;
        submitBtn.innerText = "Confirm & Reset Password";
    }
}

// ==========================================
// SEARCH
// ==========================================

function searchProduct() {
    const productPage = document.getElementById("productPageView");
    if (productPage && productPage.style.display === "block") {
        showMainContent();
    }

    const box = document.getElementById("suggestions");
    if (box) box.style.display = "none";

    const search =
        document.getElementById(
            "searchInput"
        ).value.toLowerCase().trim();

    const results =
        products.filter(
            product =>

                product.name
                    .toLowerCase()
                    .includes(search)

                ||

                product.brand
                    .toLowerCase()
                    .includes(search)

                ||

                product.category
                    .toLowerCase()
                    .includes(search)

                ||

                product.specification
                    .toLowerCase()
                    .includes(search)

        );

    displayProducts(results);

    const countEl = document.getElementById("productCount");
    if (countEl && search) {
        countEl.innerText = `${results.length} Result${results.length === 1 ? "" : "s"} for "${search}"`;
    }

    const prodSection = document.getElementById("products");
    if (prodSection && search) {
        prodSection.scrollIntoView({ behavior: "smooth" });
    }
}

// ==========================================
// SEARCH SUGGESTION
// ==========================================

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        function () {

            const value =
                this.value.toLowerCase();

            const box =
                document.getElementById(
                    "suggestions"
                );

            if (!value) {

                box.style.display =
                    "none";

                return;
            }

            const results =
                products
                    .filter(product =>

                        product.name.toLowerCase().includes(value) ||
                        product.brand.toLowerCase().includes(value) ||
                        product.category.toLowerCase().includes(value) ||
                        product.specification.toLowerCase().includes(value)

                    )
                    .slice(0, 5);

            box.innerHTML = "";

            results.forEach(product => {
                const disc = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

                box.innerHTML += `

                    <div
                        onclick="
                            selectSuggestion(
                                '${product.name}'
                            )
                        "
                        style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 14px; border-bottom:1px solid #f1f5f9;"
                    >
                        <div style="display:flex; align-items:center; gap:12px; min-width:0; flex:1;">
                            <div style="width:48px; height:48px; border-radius:8px; overflow:hidden; flex-shrink:0; border:1px solid #e2e8f0; background:#f8fafc;">
                                ${product.icon}
                            </div>
                            <div style="min-width:0;">
                                <div style="font-weight:700; color:#0f172a; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${product.name}</div>
                                <div style="font-size:12px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${product.brand} \u2022 ${product.category} \u2022 \u2605 ${product.rating}</div>
                            </div>
                        </div>

                        <div style="text-align:right; flex-shrink:0;">
                            <div style="font-weight:800; color:#155eef; font-size:14px;">\u20B9${product.price.toLocaleString("en-IN")}</div>
                            <div style="font-size:11px; color:#059669; font-weight:700;">${disc}% OFF</div>
                        </div>

                    </div>

                `;

            });

            box.style.display =
                results.length
                    ? "block"
                    : "none";

        }
    );

document
    .getElementById("searchInput")
    .addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            searchProduct();
        }
    });

document.addEventListener("click", function (e) {
    const searchBox = document.querySelector(".search-box");
    const box = document.getElementById("suggestions");
    if (box && searchBox && !searchBox.contains(e.target)) {
        box.style.display = "none";
    }
});

// ==========================================
// SELECT SEARCH SUGGESTION
// ==========================================

function selectSuggestion(name) {

    document.getElementById(
        "searchInput"
    ).value = name;

    document.getElementById(
        "suggestions"
    ).style.display = "none";

    searchProduct();
}

// ==========================================
// FILTER BY CATEGORY
// ==========================================

let currentCategory = 'all';

function filterByCategory(category) {
    const productPage = document.getElementById("productPageView");
    if (productPage && productPage.style.display === "block") {
        showMainContent();
    }

    currentCategory = category;

    document.getElementById("priceFilter").value = "all";
    document.getElementById("ratingFilter").value = "0";
    document.getElementById("storageFilter").value = "all";
    document.getElementById("screenFilter").value = "all";
    document.querySelectorAll(".brandFilter").forEach(cb => cb.checked = false);
    document.getElementById("searchInput").value = "";

    document.getElementById("products").scrollIntoView({ behavior: 'smooth' });

    filterProducts();
}

// ==========================================
// INTERACTIVE OFFERS, BUYBACK & STUDENT MODALS
// ==========================================

function previewUploadedImage(inputEl, previewContainerId) {
    const container = document.getElementById(previewContainerId);
    if (!container || !inputEl || !inputEl.files || !inputEl.files[0]) return;
    const file = inputEl.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
        container.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; margin-top:6px;">
                <img src="${e.target.result}" alt="Preview" style="width:46px; height:46px; object-fit:cover; border-radius:6px; border:1px solid #e2e8f0;">
                <div style="font-size:12px; color:#334155; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                    <b>Uploaded:</b> ${escapeHtml(file.name)}
                </div>
            </div>
        `;
        container.style.display = "block";
    };
    reader.readAsDataURL(file);
}

function openBankOfferModal() {
    const cartItems = buildCartOrderItems();
    const defaultAmount = cartItems.reduce((s, i) => s + i.subtotal, 0) || 100000;

    openModal(`
        <h2 style="margin-bottom:10px; color:#0f172a;"><i class="fa-regular fa-credit-card" style="color:#155eef;"></i> Full Swipe Bank Offer</h2>
        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">Get <b>5% Instant Discount up to \u20B95,000</b> on full swipe with Bank of Baroda (BOB), HDFC, SBI & ICICI cards.</p>
        <div class="form">
            <select id="bankOfferSelect" onchange="calculateBankOffer()">
                <option value="BOB5000">Bank of Baroda (BOB) \u2014 5% up to \u20B95,000</option>
                <option value="HDFC5000">HDFC Bank Card \u2014 5% up to \u20B95,000</option>
                <option value="SBI5000">SBI Credit Card \u2014 5% up to \u20B95,000</option>
                <option value="ICICI5000">ICICI Bank Card \u2014 5% up to \u20B95,000</option>
            </select>
            <input id="bankOfferAmount" type="number" min="1000" value="${defaultAmount}" placeholder="Enter Order Amount (\u20B9)" oninput="calculateBankOffer()">
        </div>
        <div id="bankOfferOutput" style="margin-top:14px;"></div>
    `);
    calculateBankOffer();
}

function calculateBankOffer() {
    const bankEl = document.getElementById("bankOfferSelect");
    const amtEl = document.getElementById("bankOfferAmount");
    const out = document.getElementById("bankOfferOutput");
    if (!bankEl || !amtEl || !out) return;

    const amount = Math.max(0, Number(amtEl.value || 0));
    const discount = Math.min(5000, Math.round(amount * 0.05));
    const finalPayable = Math.max(0, amount - discount);
    const code = bankEl.value;

    out.innerHTML = `
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; padding:14px; font-size:13px; color:#065f46; line-height:1.7;">
            <div><b>Promo Code:</b> <span style="background:#fff; padding:2px 8px; border-radius:6px; border:1px solid #6ee7b7; font-weight:800;">${code}</span></div>
            <div><b>5% Instant Discount (Max \u20B95,000):</b> -\u20B9${discount.toLocaleString("en-IN")}</div>
            <div style="font-size:15px;"><b>Net Payable:</b> <b style="color:#059669;">\u20B9${finalPayable.toLocaleString("en-IN")}</b></div>
        </div>
    `;
}

function openEmiOfferModal() {
    const cartItems = buildCartOrderItems();
    const defaultAmount = cartItems.reduce((s, i) => s + i.subtotal, 0) || 100000;

    openModal(`
        <h2 style="margin-bottom:10px; color:#0f172a;"><i class="fa-regular fa-calendar-alt" style="color:#155eef;"></i> Easy EMI & 5% Cashback</h2>
        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">Calculate monthly EMI plans + <b>5% Cashback up to \u20B95,000</b>.</p>
        <div class="form">
            <input id="emiCalcAmount" type="number" min="1000" value="${defaultAmount}" placeholder="Enter Order Amount (\u20B9)" oninput="calculateEmiOffer()">
            <select id="emiCalcMonths" onchange="calculateEmiOffer()">
                <option value="3">3 Months (0% Interest)</option>
                <option value="6">6 Months (0% Interest)</option>
                <option value="12">12 Months (0% Interest)</option>
                <option value="18">18 Months (Student 0% EMI)</option>
            </select>
        </div>
        <div id="emiOfferOutput" style="margin-top:14px;"></div>
    `);
    calculateEmiOffer();
}

function calculateEmiOffer() {
    const amtEl = document.getElementById("emiCalcAmount");
    const monthsEl = document.getElementById("emiCalcMonths");
    const out = document.getElementById("emiOfferOutput");
    if (!amtEl || !monthsEl || !out) return;

    const amount = Math.max(0, Number(amtEl.value || 0));
    const months = Math.max(1, Number(monthsEl.value || 3));
    const cashback = Math.min(5000, Math.round(amount * 0.05));
    const monthly = Math.round(amount / months);

    out.innerHTML = `
        <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:14px; font-size:13px; color:#1e3a8a; line-height:1.7;">
            <div style="font-size:16px;"><b>Monthly EMI:</b> <b style="color:#155eef;">\u20B9${monthly.toLocaleString("en-IN")}/month</b> \u00D7 ${months} months</div>
            <div><b>5% EMI Cashback (Max \u20B95,000):</b> \u20B9${cashback.toLocaleString("en-IN")}</div>
        </div>
    `;
}

function openFastDeliveryModal() {
    openModal(`
        <h2 style="margin-bottom:10px; color:#0f172a;"><i class="fa-solid fa-truck-fast" style="color:#155eef;"></i> Fast Delivery Checker</h2>
        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">Enter your 6-digit pincode to check express delivery availability.</p>
        <form class="form" onsubmit="event.preventDefault(); checkFastDeliveryModal();" novalidate>
            <div>
                <input id="fastDeliveryPincode" type="text" maxlength="6" placeholder="Enter 6-Digit Pincode *" oninput="clearFieldError(this, 'err_fastPin')" required>
                <small id="err_fastPin" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>
            <button type="submit"><i class="fa-solid fa-location-dot" style="margin-right:6px;"></i> Check Delivery</button>
        </form>
        <div id="fastDeliveryResult" style="margin-top:14px;"></div>
    `);
}

function checkFastDeliveryModal() {
    const inp = document.getElementById("fastDeliveryPincode");
    const res = document.getElementById("fastDeliveryResult");
    if (!inp || !res) return;
    clearFieldError(inp, "err_fastPin");
    const pin = inp.value.trim();
    if (!/^[0-9]{6}$/.test(pin)) {
        setFieldError(inp, "err_fastPin", "Please enter a valid 6-digit pincode.");
        inp.focus();
        return;
    }
    res.innerHTML = `<div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:12px; color:#065f46; font-size:13px;"><b>FREE Fast Delivery available</b> for pincode <b>${pin}</b>! Estimated delivery in <b>2\u20135 Business Days</b>.</div>`;
}

function openBuybackCalculatorModal() {
    const user = getLoggedInUser();
    const prefillEmail = user && user.email ? escapeHtml(user.email) : "";

    openModal(`
        <h2 style="margin-bottom:10px; color:#0f172a;"><i class="fa-solid fa-arrows-rotate" style="color:#155eef;"></i> Device Exchange Offer (Up to \u20B925,000)</h2>
        <p style="color:#64748b; font-size:14px; margin-bottom:12px;">Estimate your old device value, upload a photo, and choose your exchange order mode.</p>

        <form class="form" onsubmit="event.preventDefault(); submitExchangeOffer();" novalidate>
            <select id="buybackDevice" onchange="calculateBuybackValue()">
                <option value="18000">Smartphone (Flagship / 5G)</option>
                <option value="25000">Laptop (Core i5 / i7 / MacBook)</option>
                <option value="12000">Tablet / iPad</option>
            </select>

            <select id="buybackCondition" onchange="calculateBuybackValue()">
                <option value="1.0">Like New (No scratches, working perfectly)</option>
                <option value="0.75">Good (Minor wear, battery healthy)</option>
                <option value="0.5">Fair (Visible wear, screen intact)</option>
            </select>

            <div id="buybackValueOutput" style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:10px; text-align:center;"></div>

            <div>
                <input id="exchangeMobile" type="tel" maxlength="10" placeholder="10-Digit Mobile / Contact Number *" oninput="clearFieldError(this, 'err_exchangeMobile')" required>
                <small id="err_exchangeMobile" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <input id="exchangeEmail" type="email" placeholder="Email Address *" value="${prefillEmail}" oninput="clearFieldError(this, 'err_exchangeEmail')" required>
                <small id="err_exchangeEmail" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <select id="exchangeOrderMode" onchange="clearFieldError(this, 'err_exchangeMode')" required>
                    <option value="">-- Select Exchange Order Mode * --</option>
                    <option value="Instant Doorstep Pickup & Exchange">Instant Doorstep Pickup & Exchange</option>
                    <option value="Apply Exchange Credit at Checkout">Apply Exchange Credit at Checkout</option>
                    <option value="Store Drop-Off & Instant Cash">Store Drop-Off & Instant Cash</option>
                </select>
                <small id="err_exchangeMode" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <label style="display:block; font-size:12px; font-weight:700; color:#334155; margin-bottom:5px;">Upload Old Device Photo *</label>
                <input id="exchangePhoto" type="file" accept="image/*" style="padding:10px; height:auto;" onchange="clearFieldError(this, 'err_exchangePhoto'); previewUploadedImage(this, 'exchangePhotoPreview');" required>
                <small id="err_exchangePhoto" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
                <div id="exchangePhotoPreview" style="display:none;"></div>
            </div>

            <button type="submit"><i class="fa-solid fa-arrows-rotate" style="margin-right:6px;"></i> Submit Exchange Request</button>
        </form>

        <div id="exchangeSubmitResult" style="margin-top:14px;"></div>
    `);
    calculateBuybackValue();
}

function calculateBuybackValue() {
    const dev = document.getElementById("buybackDevice");
    const cond = document.getElementById("buybackCondition");
    const out = document.getElementById("buybackValueOutput");
    if (!dev || !cond || !out) return;
    const est = Math.round(Number(dev.value) * Number(cond.value));
    out.innerHTML = `<div style="font-size:12px; color:#065f46;">Estimated Instant Trade-In Value</div><div style="font-size:22px; font-weight:800; color:#059669;">\u20B9${est.toLocaleString("en-IN")}</div>`;
}

function submitExchangeOffer() {
    const devEl = document.getElementById("buybackDevice");
    const condEl = document.getElementById("buybackCondition");
    const mobEl = document.getElementById("exchangeMobile");
    const emailEl = document.getElementById("exchangeEmail");
    const modeEl = document.getElementById("exchangeOrderMode");
    const photoEl = document.getElementById("exchangePhoto");
    const resEl = document.getElementById("exchangeSubmitResult");
    if (!mobEl || !emailEl || !modeEl || !photoEl || !resEl) return;

    [
        [mobEl, "err_exchangeMobile"],
        [emailEl, "err_exchangeEmail"],
        [modeEl, "err_exchangeMode"],
        [photoEl, "err_exchangePhoto"]
    ].forEach(([el, id]) => clearFieldError(el, id));

    const mobile = mobEl.value.trim();
    const email = emailEl.value.trim();
    const mode = modeEl.value.trim();
    const hasPhoto = photoEl.files && photoEl.files.length > 0;

    let hasErr = false;
    if (!/^[0-9]{10}$/.test(mobile)) {
        setFieldError(mobEl, "err_exchangeMobile", "Please enter a valid 10-digit mobile number.");
        hasErr = true;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, "err_exchangeEmail", "Please enter a valid email address.");
        hasErr = true;
    }
    if (!mode) {
        setFieldError(modeEl, "err_exchangeMode", "Please select an exchange order mode.");
        hasErr = true;
    }
    if (!hasPhoto) {
        setFieldError(photoEl, "err_exchangePhoto", "Please upload a photo of your old device.");
        hasErr = true;
    }
    if (hasErr) {
        showToast("Please fill up all required exchange details and upload a photo.");
        return;
    }

    const est = Math.round(Number(devEl.value) * Number(condEl.value));
    const exchangeId = "EX" + Date.now();
    try {
        const list = JSON.parse(localStorage.getItem("electromart_exchange_requests") || "[]");
        list.unshift({ exchangeId, mobile, email, mode, estimatedValue: est, photoName: photoEl.files[0].name, createdAt: new Date().toISOString() });
        localStorage.setItem("electromart_exchange_requests", JSON.stringify(list));
    } catch (e) {}

    resEl.innerHTML = `
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; padding:14px; font-size:13px; color:#065f46; line-height:1.6;">
            <div style="font-size:15px; font-weight:800; margin-bottom:6px;"><i class="fa-solid fa-circle-check"></i> Exchange Request Submitted (#${exchangeId})</div>
            <div><b>Estimated Value:</b> \u20B9${est.toLocaleString("en-IN")}</div>
            <div><b>Order Mode:</b> ${escapeHtml(mode)}</div>
            <div><b>Contact:</b> ${escapeHtml(mobile)} \u2022 ${escapeHtml(email)}</div>
        </div>
    `;
    showToast("Exchange offer submitted! ID: #" + exchangeId);
}

function openStudentVerifyModal() {
    openModal(`
        <h2 style="margin-bottom:10px; color:#0f172a;"><i class="fa-solid fa-graduation-cap" style="color:#155eef;"></i> Student Verification (18+ & Aadhaar)</h2>
        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">Verify your 18+ student status with Aadhaar Card & Student ID to unlock <b>12% OFF + 0% EMI</b>.</p>
        <form class="form" onsubmit="event.preventDefault(); verifyStudentId();" novalidate>
            <div>
                <input id="studentNameInput" type="text" placeholder="Student Full Name *" oninput="clearFieldError(this, 'err_studentName')" required>
                <small id="err_studentName" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>
            <div>
                <input id="studentIdInput" type="text" placeholder="College Email (.edu / .ac.in) or Student ID *" oninput="clearFieldError(this, 'err_studentId')" required>
                <small id="err_studentId" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>
            <div>
                <input id="studentAadhaarInput" type="text" maxlength="12" placeholder="12-Digit Aadhaar Card Number *" oninput="clearFieldError(this, 'err_studentAadhaar')" required>
                <small id="err_studentAadhaar" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>
            <div>
                <label style="display:block; font-size:12px; font-weight:700; color:#334155; margin-bottom:5px;">Upload Aadhaar / Student ID Photo *</label>
                <input id="studentDocPhoto" type="file" accept="image/*" style="padding:10px; height:auto;" onchange="clearFieldError(this, 'err_studentDoc'); previewUploadedImage(this, 'studentDocPreview');" required>
                <small id="err_studentDoc" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
                <div id="studentDocPreview" style="display:none;"></div>
            </div>
            <div>
                <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#1e293b; font-weight:600; cursor:pointer;">
                    <input id="studentAgeCheck" type="checkbox" style="width:18px; height:18px; margin:0;" onchange="clearFieldError(null, 'err_studentAge')">
                    I confirm that I am 18+ years old and hold a valid Student ID & Aadhaar Card *
                </label>
                <small id="err_studentAge" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>
            <button type="submit"><i class="fa-solid fa-circle-check" style="margin-right:6px;"></i> Verify & Unlock Student Offer</button>
        </form>
        <div id="studentVerifyResult" style="margin-top:14px;"></div>
    `);
}

function verifyStudentId() {
    const nameEl = document.getElementById("studentNameInput");
    const idEl = document.getElementById("studentIdInput");
    const aadhaarEl = document.getElementById("studentAadhaarInput");
    const docEl = document.getElementById("studentDocPhoto");
    const ageEl = document.getElementById("studentAgeCheck");
    const res = document.getElementById("studentVerifyResult");
    if (!nameEl || !idEl || !aadhaarEl || !docEl || !ageEl || !res) return;

    [
        [nameEl, "err_studentName"],
        [idEl, "err_studentId"],
        [aadhaarEl, "err_studentAadhaar"],
        [docEl, "err_studentDoc"],
        [null, "err_studentAge"]
    ].forEach(([el, id]) => clearFieldError(el, id));

    let hasErr = false;
    if (nameEl.value.trim().length < 2) {
        setFieldError(nameEl, "err_studentName", "Please enter your full name.");
        hasErr = true;
    }
    if (idEl.value.trim().length < 4) {
        setFieldError(idEl, "err_studentId", "Please enter a valid college email or Student ID.");
        hasErr = true;
    }
    if (!/^[0-9]{12}$/.test(aadhaarEl.value.trim())) {
        setFieldError(aadhaarEl, "err_studentAadhaar", "Please enter a valid 12-digit Aadhaar number.");
        hasErr = true;
    }
    if (!docEl.files || docEl.files.length === 0) {
        setFieldError(docEl, "err_studentDoc", "Please upload your Aadhaar or Student ID photo.");
        hasErr = true;
    }
    if (!ageEl.checked) {
        setFieldError(null, "err_studentAge", "You must confirm that you are 18+ years old.");
        hasErr = true;
    }

    if (hasErr) {
        showToast("Please complete all 18+ Student & Aadhaar verification details.");
        return;
    }

    res.innerHTML = `<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:12px; text-align:center; color:#1e3a8a; font-size:14px;"><b>${escapeHtml(nameEl.value.trim())}</b> verified (18+ & Aadhaar)! Use code <b style="color:#155eef;">STUDENT12</b> at checkout for 12% OFF + 0% EMI.</div>`;
    showToast("Student ID & Aadhaar verified! Coupon: STUDENT12");
}

// ==========================================
// FILTER PRODUCTS
// ==========================================

function filterProducts() {

    const maxPrice =
        document.getElementById(
            "priceFilter"
        ).value;

    const minRating =
        Number(
            document.getElementById(
                "ratingFilter"
            ).value
        );

    const storage =
        document.getElementById(
            "storageFilter"
        ).value;

    const screen =
        document.getElementById(
            "screenFilter"
        ).value;

    const selectedBrands =
        [...document.querySelectorAll(
            ".brandFilter:checked"
        )]
            .map(
                checkbox =>
                    checkbox.value
            );

    const filtered =
        products.filter(product => {

            const priceOK =
                maxPrice === "all"
                ||
                product.price <=
                Number(maxPrice);

            const ratingOK =
                product.rating >=
                minRating;

            const brandOK =
                selectedBrands.length === 0
                ||
                selectedBrands.includes(
                    product.brand
                );

            const storageOK =
                storage === "all"
                ||
                product.storage === storage;

            const screenOK =
                screen === "all"
                ||
                product.screen === screen;

            const categoryOK =
                currentCategory === "all"
                ||
                product.category.toLowerCase() === currentCategory.toLowerCase();

            return (
                priceOK &&
                ratingOK &&
                brandOK &&
                storageOK &&
                screenOK &&
                categoryOK
            );

        });

    displayProducts(filtered);
}

// ==========================================
// CLEAR FILTERS
// ==========================================

function clearFilters() {

    currentCategory = 'all';

    document.getElementById(
        "priceFilter"
    ).value = "all";

    document.getElementById(
        "ratingFilter"
    ).value = "0";

    document.getElementById(
        "storageFilter"
    ).value = "all";

    document.getElementById(
        "screenFilter"
    ).value = "all";

    document.querySelectorAll(
        ".brandFilter"
    ).forEach(
        checkbox =>
            checkbox.checked = false
    );

    document.getElementById(
        "searchInput"
    ).value = "";

    displayProducts();
}

// ==========================================
// SCROLL PRODUCTS
// ==========================================

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView();

}

// ==========================================
// MODAL
// ==========================================

function openModal(content) {

    document.getElementById(
        "modalBody"
    ).innerHTML = content;

    document.getElementById(
        "modal"
    ).style.display = "flex";
}

function closeModal() {

    document.getElementById(
        "modal"
    ).style.display = "none";
}

function closeOutside(event) {

    if (
        event.target.id === "modal"
    ) {

        closeModal();

    }

}

// ==========================================
// TOAST
// ==========================================

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.innerText = message;

    toast.style.display = "block";

    setTimeout(
        () => {

            toast.style.display =
                "none";

        },
        2500
    );

}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayProducts();

updateCartCount();
updateAuthUI();

// ==========================================
// AD SLIDER (BUYBACK + STUDENT OFFER)
// ==========================================

(function () {

    const slides = document.querySelectorAll('.ad-slide');
    const dots = document.querySelectorAll('.ad-dot');
    const wrapper = document.getElementById('ad-slider');

    let current = 0;
    let direction = 1;   // 1 = forward, -1 = backward
    let timer = null;
    let progress = null;

    function goTo(index, dir) {

        // Remove active from current
        slides[current].classList.remove('active-slide', 'slide-enter', 'slide-enter-left');
        dots[current].classList.remove('active-dot');

        current = (index + slides.length) % slides.length;
        direction = (dir !== undefined) ? dir : 1;

        // Add entry animation class based on direction
        const enterClass = direction >= 0 ? 'slide-enter' : 'slide-enter-left';

        slides[current].classList.add('active-slide', enterClass);
        dots[current].classList.add('active-dot');

        // Remove animation class after it finishes so it can retrigger
        setTimeout(() => {
            slides[current].classList.remove('slide-enter', 'slide-enter-left');
        }, 650);

        // Restart progress bar
        restartProgress();
    }

    function restartProgress() {
        // Remove old bar if any
        const old = document.querySelector('.ad-slider-progress');
        if (old) old.remove();

        const bar = document.createElement('div');
        bar.className = 'ad-slider-progress';
        slides[current].appendChild(bar);
    }

    function startAuto() {
        clearInterval(timer);
        timer = setInterval(() => {
            goTo(current + 1, 1);
        }, 5000);
    }

    function stopAuto() {
        clearInterval(timer);
    }

    // Initialize
    slides[current].classList.add('active-slide');
    dots[current].classList.add('active-dot');
    restartProgress();
    startAuto();

    // Pause on hover
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopAuto);
        wrapper.addEventListener('mouseleave', startAuto);
    }

    // Expose for onclick attributes
    window.adSliderMove = function (dir) {
        goTo(current + dir, dir);
        startAuto();
    };

    window.adSliderGoTo = function (index) {
        const dir = index >= current ? 1 : -1;
        goTo(index, dir);
        startAuto();
    };

})();

// ==========================================
// INTERACTIVE WARRANTY & EASY RETURNS
// ==========================================

function openWarrantyModal() {
    const user = getLoggedInUser();
    const prefillEmail = user && user.email ? escapeHtml(user.email) : "";

    const html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-shield-halved" style="color:#155eef;"></i> Warranty Center
            </h2>
            <button onclick="showMyOrders()" class="secondary" style="padding:6px 12px; font-size:12px; border-radius:6px;">
                <i class="fa-solid fa-box-open"></i> My Orders
            </button>
        </div>

        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">
            Register your product, claim manufacturer warranty, or add 1-Year Extended Warranty (\u20B9999).
        </p>

        <form class="form" onsubmit="event.preventDefault(); submitWarrantyRequest();" novalidate>
            <div>
                <input
                    id="warrantyOrderId"
                    type="text"
                    placeholder="Order ID * (e.g. EM1700000000000)"
                    oninput="clearFieldError(this, 'err_warrantyOrderId')"
                    required
                >
                <small id="err_warrantyOrderId" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <input
                    id="warrantyEmail"
                    type="email"
                    placeholder="Registered Email Address *"
                    value="${prefillEmail}"
                    oninput="clearFieldError(this, 'err_warrantyEmail')"
                    required
                >
                <small id="err_warrantyEmail" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <select id="warrantyAction" onchange="clearFieldError(this, 'err_warrantyAction')" required>
                    <option value="">-- Select Warranty Service * --</option>
                    <option value="Register Product Warranty">Register Product Warranty (1 Year Free)</option>
                    <option value="Claim Warranty Repair">Claim Warranty Repair / Replacement</option>
                    <option value="Extend Warranty (+1 Year - \u20B9999)">Extend Warranty (+1 Year - \u20B9999)</option>
                </select>
                <small id="err_warrantyAction" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <input id="warrantyIssue" type="text" placeholder="Issue / Product Serial Note (Optional)">

            <button id="warrantySubmitBtn" type="submit">
                <i class="fa-solid fa-shield-check" style="margin-right:6px;"></i> Submit Warranty Request
            </button>
        </form>

        <div id="warrantyResult" style="margin-top:16px;"></div>
    `;

    openModal(html);
}

async function submitWarrantyRequest() {
    const orderEl = document.getElementById("warrantyOrderId");
    const emailEl = document.getElementById("warrantyEmail");
    const actionEl = document.getElementById("warrantyAction");
    const issueEl = document.getElementById("warrantyIssue");
    const resultEl = document.getElementById("warrantyResult");
    if (!orderEl || !emailEl || !actionEl || !resultEl) return;

    [
        [orderEl, "err_warrantyOrderId"],
        [emailEl, "err_warrantyEmail"],
        [actionEl, "err_warrantyAction"]
    ].forEach(([el, errId]) => clearFieldError(el, errId));

    const rawOrderId = orderEl.value.trim();
    const email = emailEl.value.trim();
    const action = actionEl.value.trim();
    const note = issueEl ? issueEl.value.trim() : "";

    let hasError = false;
    if (!rawOrderId) {
        setFieldError(orderEl, "err_warrantyOrderId", "Please enter your Order ID.");
        hasError = true;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, "err_warrantyEmail", "Please enter a valid email address.");
        hasError = true;
    }
    if (!action) {
        setFieldError(actionEl, "err_warrantyAction", "Please select a warranty service.");
        hasError = true;
    }
    if (hasError) {
        showToast("Please fill up all required warranty details.");
        return;
    }

    const normalizedId = rawOrderId.replace(/^#/, "").toUpperCase();
    let matchedOrder = getAllLocalOrders().find(o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId);

    if (!matchedOrder) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000);
            const res = await fetch(`${API_ORDERS_URL}/all`, { signal: controller.signal });
            clearTimeout(timeoutId);
            if (res.ok) {
                const json = await res.json();
                if (json.success && Array.isArray(json.data)) {
                    matchedOrder = json.data.find(o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId);
                }
            }
        } catch (e) { }
    }

    if (!matchedOrder) {
        setFieldError(orderEl, "err_warrantyOrderId", `Order #${normalizedId} not found. Check My Orders for a valid Order ID.`);
        resultEl.innerHTML = "";
        return;
    }

    const ticketId = "WR" + Date.now();
    const productsList = (matchedOrder.items || []).map(i => `${escapeHtml(i.productName)} (\u00D7${i.quantity})`).join(", ");

    try {
        const list = JSON.parse(localStorage.getItem("electromart_warranty_requests") || "[]");
        list.unshift({ ticketId, orderCode: normalizedId, email, action, note, createdAt: new Date().toISOString() });
        localStorage.setItem("electromart_warranty_requests", JSON.stringify(list));
    } catch (e) { }

    resultEl.innerHTML = `
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; padding:14px; font-size:13px; color:#065f46; line-height:1.6;">
            <div style="font-size:15px; font-weight:800; margin-bottom:6px;">
                <i class="fa-solid fa-circle-check"></i> Warranty Request Confirmed (#${ticketId})
            </div>
            <div><b>Order ID:</b> #${escapeHtml(matchedOrder.orderCode)}</div>
            <div><b>Products:</b> ${productsList || "ElectroMart Order"}</div>
            <div><b>Service:</b> ${escapeHtml(action)}</div>
            <div><b>Support Helpline:</b> 1800-1400 (24/7 Toll-Free)</div>
        </div>
    `;
    showToast("Warranty request submitted!");
}

function openEasyReturnsModal() {
    const html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-right-left" style="color:#155eef;"></i> 30-Day Easy Returns
            </h2>
            <button onclick="showMyOrders()" class="secondary" style="padding:6px 12px; font-size:12px; border-radius:6px;">
                <i class="fa-solid fa-box-open"></i> My Orders
            </button>
        </div>

        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">
            Return or replace eligible products within <b>30 days</b> of purchase with free doorstep pickup.
        </p>

        <form class="form" onsubmit="event.preventDefault(); submitReturnRequest();" novalidate>
            <div>
                <input
                    id="returnOrderId"
                    type="text"
                    placeholder="Order ID * (e.g. EM1700000000000)"
                    oninput="clearFieldError(this, 'err_returnOrderId')"
                    required
                >
                <small id="err_returnOrderId" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <select id="returnType" onchange="clearFieldError(this, 'err_returnType')" required>
                    <option value="">-- Select Return Option * --</option>
                    <option value="Full Refund">Full Refund (3\u20135 Business Days)</option>
                    <option value="Instant Replacement">Product Replacement</option>
                </select>
                <small id="err_returnType" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <div>
                <select id="returnReason" onchange="clearFieldError(this, 'err_returnReason')" required>
                    <option value="">-- Reason for Return * --</option>
                    <option value="Damaged or Defective Product">Damaged or Defective Product</option>
                    <option value="Wrong Item Delivered">Wrong Item Delivered</option>
                    <option value="Performance / Quality Issue">Performance / Quality Issue</option>
                    <option value="No Longer Needed">No Longer Needed</option>
                </select>
                <small id="err_returnReason" style="display:none; color:#dc2626; font-size:12px; margin-top:4px; font-weight:600;"></small>
            </div>

            <input id="returnComments" type="text" placeholder="Additional Comments (Optional)">

            <button id="returnSubmitBtn" type="submit">
                <i class="fa-solid fa-rotate-left" style="margin-right:6px;"></i> Request Return Pickup
            </button>
        </form>

        <div id="returnResult" style="margin-top:16px;"></div>
    `;

    openModal(html);
}

async function submitReturnRequest() {
    const orderEl = document.getElementById("returnOrderId");
    const typeEl = document.getElementById("returnType");
    const reasonEl = document.getElementById("returnReason");
    const commentsEl = document.getElementById("returnComments");
    const resultEl = document.getElementById("returnResult");
    if (!orderEl || !typeEl || !reasonEl || !resultEl) return;

    [
        [orderEl, "err_returnOrderId"],
        [typeEl, "err_returnType"],
        [reasonEl, "err_returnReason"]
    ].forEach(([el, errId]) => clearFieldError(el, errId));

    const rawOrderId = orderEl.value.trim();
    const returnType = typeEl.value.trim();
    const reason = reasonEl.value.trim();
    const comments = commentsEl ? commentsEl.value.trim() : "";

    let hasError = false;
    if (!rawOrderId) {
        setFieldError(orderEl, "err_returnOrderId", "Please enter your Order ID.");
        hasError = true;
    }
    if (!returnType) {
        setFieldError(typeEl, "err_returnType", "Please select Refund or Replacement.");
        hasError = true;
    }
    if (!reason) {
        setFieldError(reasonEl, "err_returnReason", "Please choose a reason for return.");
        hasError = true;
    }
    if (hasError) {
        showToast("Please fill up all required return details.");
        return;
    }

    const normalizedId = rawOrderId.replace(/^#/, "").toUpperCase();
    let matchedOrder = getAllLocalOrders().find(o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId);

    if (!matchedOrder) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000);
            const res = await fetch(`${API_ORDERS_URL}/all`, { signal: controller.signal });
            clearTimeout(timeoutId);
            if (res.ok) {
                const json = await res.json();
                if (json.success && Array.isArray(json.data)) {
                    matchedOrder = json.data.find(o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId);
                }
            }
        } catch (e) { }
    }

    if (!matchedOrder) {
        setFieldError(orderEl, "err_returnOrderId", `Order #${normalizedId} not found. Check My Orders for a valid Order ID.`);
        resultEl.innerHTML = "";
        return;
    }

    const orderDate = matchedOrder.createdAt ? new Date(matchedOrder.createdAt) : new Date();
    const daysElapsed = Math.max(0, Math.floor((Date.now() - orderDate.getTime()) / (1000 * 60 * 60 * 24)));
    if (daysElapsed > 30) {
        setFieldError(orderEl, "err_returnOrderId", "This order is older than the 30-day return window.");
        resultEl.innerHTML = "";
        return;
    }

    const returnId = "RT" + Date.now();
    const productsList = (matchedOrder.items || []).map(i => `${escapeHtml(i.productName)} (\u00D7${i.quantity})`).join(", ");

    try {
        const list = JSON.parse(localStorage.getItem("electromart_return_requests") || "[]");
        list.unshift({ returnId, orderCode: normalizedId, returnType, reason, comments, createdAt: new Date().toISOString() });
        localStorage.setItem("electromart_return_requests", JSON.stringify(list));
    } catch (e) { }

    resultEl.innerHTML = `
        <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:14px; font-size:13px; color:#1e3a8a; line-height:1.6;">
            <div style="font-size:15px; font-weight:800; margin-bottom:6px;">
                <i class="fa-solid fa-circle-check" style="color:#10b981;"></i> Return Pickup Scheduled (#${returnId})
            </div>
            <div><b>Order ID:</b> #${escapeHtml(matchedOrder.orderCode)}</div>
            <div><b>Products:</b> ${productsList || "ElectroMart Order"}</div>
            <div><b>Return Type:</b> ${escapeHtml(returnType)} (${escapeHtml(reason)})</div>
            <div><b>Pickup Address:</b> ${escapeHtml(matchedOrder.deliveryAddress)} - ${escapeHtml(matchedOrder.pincode)}</div>
            <div><b>Estimated Pickup:</b> Within 24\u201348 Hours \u2022 Helpline: <b>1800-1400</b></div>
        </div>
    `;
    showToast("Return request scheduled!");
}

// ==========================================
// TRACK ORDER & INTERACTIVE CHAT SUPPORT
// ==========================================

function openTrackOrderModal(prefillOrderId = "") {
    const html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <h2 style="margin:0; font-size:22px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-truck-fast" style="color:#155eef;"></i> Track Your Order
            </h2>
            <button onclick="showMyOrders()" class="secondary" style="padding:6px 12px; font-size:12px; border-radius:6px;">
                <i class="fa-solid fa-box-open"></i> My Orders
            </button>
        </div>

        <p style="color:#64748b; font-size:14px; margin-bottom:14px;">
            Enter your Order ID (for example: <b>EM1700000000000</b> or <b>#EM1700000000000</b>) to view live package status, product details, and estimated delivery days.
        </p>

        <form class="form" onsubmit="event.preventDefault(); submitTrackOrder();" novalidate>
            <div>
                <input
                    id="trackOrderIdInput"
                    type="text"
                    placeholder="Enter Order ID * (e.g. EM1700000000000)"
                    value="${escapeHtml(prefillOrderId)}"
                    oninput="clearFieldError(this, 'err_trackOrderId')"
                    required
                >
                <small id="err_trackOrderId" style="display:none; color:#dc2626; font-size:12px; margin-top:5px; font-weight:600;"></small>
            </div>

            <button id="trackOrderSubmitBtn" type="submit">
                <i class="fa-solid fa-magnifying-glass" style="margin-right:6px;"></i> Track Order
            </button>
        </form>

        <div id="trackOrderResult" style="margin-top:16px;"></div>
    `;

    openModal(html);
    setTimeout(() => {
        const inp = document.getElementById("trackOrderIdInput");
        if (inp) inp.focus();
    }, 100);
}

async function submitTrackOrder() {
    const inputEl = document.getElementById("trackOrderIdInput");
    const resultEl = document.getElementById("trackOrderResult");
    const btn = document.getElementById("trackOrderSubmitBtn");
    if (!inputEl || !resultEl) return;

    clearFieldError(inputEl, "err_trackOrderId");
    const rawId = inputEl.value.trim();

    if (!rawId) {
        setFieldError(inputEl, "err_trackOrderId", "Please fill up Order ID first! Order ID is required.");
        inputEl.focus();
        resultEl.innerHTML = "";
        return;
    }

    const normalizedId = rawId.replace(/^#/, "").trim().toUpperCase();
    if (!/^EM[0-9]{6,}$/.test(normalizedId)) {
        setFieldError(inputEl, "err_trackOrderId", "Invalid format. Order ID must look like EM1700000000000.");
        inputEl.focus();
        resultEl.innerHTML = "";
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Checking Order...`;
    }

    let matchedOrder = getAllLocalOrders().find(
        o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId
    );

    if (!matchedOrder) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2500);
            const res = await fetch(`${API_ORDERS_URL}/all`, { signal: controller.signal });
            clearTimeout(timeoutId);
            if (res.ok) {
                const json = await res.json();
                if (json.success && Array.isArray(json.data)) {
                    matchedOrder = json.data.find(
                        o => o && o.orderCode && o.orderCode.toUpperCase() === normalizedId
                    );
                }
            }
        } catch (e) {
            // Backend offline; local lookup already checked
        }
    }

    if (btn) {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-magnifying-glass" style="margin-right:6px;"></i> Track Order`;
    }

    if (!matchedOrder) {
        setFieldError(inputEl, "err_trackOrderId", `No order found with ID #${normalizedId}. Check My Orders for your Order ID.`);
        resultEl.innerHTML = "";
        return;
    }

    const orderDate = matchedOrder.createdAt ? new Date(matchedOrder.createdAt) : new Date();
    const daysElapsed = Math.max(0, Math.floor((Date.now() - orderDate.getTime()) / (1000 * 60 * 60 * 24)));
    const estMinDays = Math.max(1, 2 - daysElapsed);
    const estMaxDays = Math.max(2, 5 - daysElapsed);
    const deliveryEstimateText = daysElapsed >= 5
        ? "Delivered / Arriving Today"
        : `Estimated ${estMinDays}\u2013${estMaxDays} Business Days`;

    const stepIndex = daysElapsed >= 5 ? 3 : daysElapsed >= 2 ? 2 : daysElapsed >= 1 ? 1 : 0;
    const steps = ["Order Confirmed", "Packed & Shipped", "Out for Delivery", "Delivered"];

    const timelineHtml = steps.map((label, idx) => {
        const done = idx <= stepIndex;
        return `
            <div style="flex:1; text-align:center; position:relative;">
                <div style="width:26px; height:26px; margin:0 auto 6px; border-radius:50%; background:${done ? '#10b981' : '#e2e8f0'}; color:${done ? '#fff' : '#64748b'}; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700;">
                    ${done ? '<i class="fa-solid fa-check"></i>' : idx + 1}
                </div>
                <div style="font-size:11px; font-weight:${done ? '700' : '500'}; color:${done ? '#0f172a' : '#64748b'};">${label}</div>
            </div>
        `;
    }).join("");

    const itemsHtml = (matchedOrder.items || []).map(item => `
        <div style="display:flex; justify-content:space-between; font-size:13px; color:#334155; padding:5px 0; border-bottom:1px dashed #e2e8f0;">
            <span><b>${escapeHtml(item.productName)}</b>${item.brand ? ` (${escapeHtml(item.brand)})` : ""} Ãƒ\u2014 ${item.quantity}</span>
            <b>\u20B9${Number(item.subtotal || (item.unitPrice * item.quantity)).toLocaleString("en-IN")}</b>
        </div>
    `).join("");

    resultEl.innerHTML = `
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
                <div>
                    <div style="font-size:16px; font-weight:800; color:#0f172a;">Order #${escapeHtml(matchedOrder.orderCode)}</div>
                    <div style="font-size:12px; color:#64748b;">Placed on ${orderDate.toLocaleString()}</div>
                </div>
                <span style="background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700;">
                    <i class="fa-solid fa-clock"></i> ${deliveryEstimateText}
                </span>
            </div>

            <div style="display:flex; gap:6px; background:white; border:1px solid #e2e8f0; border-radius:10px; padding:12px 8px; margin-bottom:14px;">
                ${timelineHtml}
            </div>

            <div style="background:white; border:1px solid #e2e8f0; border-radius:10px; padding:12px; margin-bottom:12px;">
                <div style="font-size:12px; font-weight:700; color:#64748b; text-transform:uppercase; margin-bottom:6px;">Ordered Products</div>
                ${itemsHtml}
                <div style="display:flex; justify-content:space-between; padding-top:8px; font-size:15px;">
                    <span style="font-weight:700; color:#0f172a;">Total Amount</span>
                    <b style="color:#155eef;">\u20B9${Number(matchedOrder.totalAmount || 0).toLocaleString("en-IN")}</b>
                </div>
            </div>

            <div style="font-size:12px; color:#475569; line-height:1.6;">
                <div><b>Customer:</b> ${escapeHtml(matchedOrder.customerName)} (${escapeHtml(matchedOrder.mobileNumber)})</div>
                <div><b>Delivery Address:</b> ${escapeHtml(matchedOrder.deliveryAddress)} - ${escapeHtml(matchedOrder.pincode)}</div>
                <div><b>Payment Method:</b> ${escapeHtml(matchedOrder.paymentMethod)}</div>
            </div>
        </div>
    `;
}

function openChatSupportModal() {
    const html = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:2px solid #e2e8f0; padding-bottom:12px;">
            <div>
                <h2 style="margin:0; font-size:21px; color:#1e293b; display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-headset" style="color:#155eef;"></i> ElectroMart 24/7 Support
                </h2>
                <div style="font-size:12px; color:#10b981; font-weight:600; margin-top:3px;">
                    <i class="fa-solid fa-circle" style="font-size:8px;"></i> Live Agent Online
                </div>
            </div>
            <a href="tel:18001400" style="background:#eff6ff; color:#155eef; border:1px solid #bfdbfe; padding:8px 12px; border-radius:8px; font-size:13px; font-weight:700; text-decoration:none;">
                <i class="fa-solid fa-phone"></i> Call 1800-1400
            </a>
        </div>

        <div id="chatMessagesBox" style="height:240px; overflow-y:auto; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px; margin-bottom:12px; display:flex; flex-direction:column; gap:10px;">
            <div style="align-self:flex-start; max-width:85%; background:white; border:1px solid #e2e8f0; padding:10px 12px; border-radius:10px; font-size:13px; color:#1e293b;">
                <b>Support Agent:</b> Hello! Welcome to ElectroMart Support. Need help with an order, payment, or warranty? You can chat here or call us toll-free at <b>1800-1400</b>.
            </div>
        </div>

        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
            <button type="button" onclick="sendQuickChat('Track my order')" class="secondary" style="padding:6px 10px; font-size:12px; border-radius:20px;">Track my order</button>
            <button type="button" onclick="sendQuickChat('Payment & EMI help')" class="secondary" style="padding:6px 10px; font-size:12px; border-radius:20px;">Payment & EMI</button>
            <button type="button" onclick="sendQuickChat('Return & Warranty')" class="secondary" style="padding:6px 10px; font-size:12px; border-radius:20px;">Return & Warranty</button>
            <button type="button" onclick="sendQuickChat('Toll-free number')" class="secondary" style="padding:6px 10px; font-size:12px; border-radius:20px;">Call 1800-1400</button>
        </div>

        <form style="display:flex; gap:8px;" onsubmit="event.preventDefault(); sendChatMessage();">
            <input id="chatSupportInput" type="text" placeholder="Type your message..." style="flex:1; height:42px; border:1px solid #cbd5e1; border-radius:8px; padding:0 12px; font-size:14px; outline:none;">
            <button type="submit" style="height:42px; padding:0 18px; background:#155eef; color:white; border:none; border-radius:8px; font-weight:700; cursor:pointer;">
                <i class="fa-solid fa-paper-plane"></i> Send
            </button>
        </form>
    `;

    openModal(html);
    setTimeout(() => {
        const inp = document.getElementById("chatSupportInput");
        if (inp) inp.focus();
    }, 100);
}

function sendQuickChat(text) {
    const inp = document.getElementById("chatSupportInput");
    if (inp) {
        inp.value = text;
        sendChatMessage();
    }
}

function sendChatMessage() {
    const inp = document.getElementById("chatSupportInput");
    const box = document.getElementById("chatMessagesBox");
    if (!inp || !box) return;

    const msg = inp.value.trim();
    if (!msg) return;

    box.innerHTML += `
        <div style="align-self:flex-end; max-width:80%; background:#155eef; color:white; padding:9px 12px; border-radius:10px; font-size:13px;">
            ${escapeHtml(msg)}
        </div>
    `;
    inp.value = "";
    box.scrollTop = box.scrollHeight;

    const lower = msg.toLowerCase();
    let reply = "Thanks for reaching out! Our team is reviewing your query. For urgent help, call our 24/7 toll-free helpline at <b>1800-1400</b>.";
    if (lower.includes("track") || lower.includes("order")) {
        reply = "You can track your package anytime using your Order ID (e.g. <b>EM...</b>) in <b>Track Order</b> or view it under <b>My Orders</b>. Standard delivery takes <b>2\u20135 business days</b>.";
    } else if (lower.includes("payment") || lower.includes("emi")) {
        reply = "We support Online Payment, Credit/Debit Cards, UPI, Easy EMI (5% cashback up to \u20B95,000), and Cash on Delivery.";
    } else if (lower.includes("return") || lower.includes("warranty")) {
        reply = "All products include a <b>30-day Easy Return</b> policy and manufacturer warranty. Call <b>1800-1400</b> for instant claim assistance.";
    } else if (lower.includes("1800") || lower.includes("call") || lower.includes("number") || lower.includes("phone")) {
        reply = "Our 24/7 toll-free customer care number is <b>1800-1400</b>. Tap <b>Call 1800-1400</b> at the top to connect immediately!";
    }

    setTimeout(() => {
        const currentBox = document.getElementById("chatMessagesBox");
        if (!currentBox) return;
        currentBox.innerHTML += `
            <div style="align-self:flex-start; max-width:85%; background:white; border:1px solid #e2e8f0; padding:9px 12px; border-radius:10px; font-size:13px; color:#1e293b;">
                <b>Support Agent:</b> ${reply}
            </div>
        `;
        currentBox.scrollTop = currentBox.scrollHeight;
    }, 350);
}
