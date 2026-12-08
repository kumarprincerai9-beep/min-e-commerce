// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "⌚"
    },
    {
        id: 3,
        name: "Laptop",
        price: 45999,
        image: "💻"
    },
    {
        id: 4,
        name: "Mobile Phone",
        price: 15999,
        image: "📱"
    },
    {
        id: 5,
        name: "Camera",
        price: 12999,
        image: "📷"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 999,
        image: "🔊"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts() {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.image}</div>

            <h3>${product.name}</h3>

            <p class="price">₹${product.price.toLocaleString("en-IN")}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);

    });
}


// Add Product to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    displayCart();
}


// Display Cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const totalPrice = document.getElementById("totalPrice");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>

            <span>₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

    cartCount.textContent = count;

    totalPrice.textContent = total.toLocaleString("en-IN");

}


// Remove Product
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();

}


// Checkout Elements
const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutModal = document.getElementById("checkoutModal");

const closeModal = document.getElementById("closeModal");


// Checkout Preview
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const checkoutDetails =
        document.getElementById("checkoutDetails");

    const checkoutTotal =
        document.getElementById("checkoutTotal");

    checkoutDetails.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const amount = item.price * item.quantity;

        total += amount;

        const p = document.createElement("p");

        p.textContent =
            `${item.name} × ${item.quantity} = ₹${amount.toLocaleString("en-IN")}`;

        checkoutDetails.appendChild(p);

    });

    checkoutTotal.textContent = total.toLocaleString("en-IN");

    checkoutModal.style.display = "flex";

});


// Close Modal
closeModal.addEventListener("click", function() {

    checkoutModal.style.display = "none";

});


// Confirm Order (Demo)
document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        alert("Thank you! Your demo order is confirmed.");

        cart = [];

        displayCart();

        checkoutModal.style.display = "none";

    });


// Initial Display
displayProducts();

displayCart();