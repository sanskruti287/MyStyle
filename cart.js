
const cartItemsContainer = document.getElementById("cart-items");

function getCart() {
    return JSON.parse(localStorage.getItem("mystyleCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("mystyleCart", JSON.stringify(cart));
}

function renderCart() {

    const cart = getCart();

    let subtotal = 0;
    let totalQuantity = 0;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>YOUR BAG IS EMPTY</h2>
                <p>Looks like you haven't added anything yet.</p>
                <a href="index.html">EXPLORE MYSTYLE</a>
            </div>
        `;
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;
        totalQuantity += item.quantity;

        const cartProduct = document.createElement("div");

        cartProduct.className = "cart-product";

        cartProduct.innerHTML = `
            <div class="cart-product-placeholder">
                <img
                    src="${item.image || ''}"
                    alt="${item.name}"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="cart-product-details">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Colour: ${item.colour || "Default"}</p>

                <p>Size: ${item.size || "M"}</p>

                <p class="cart-item-total">
                    Total: ₹${itemTotal}
                </p>

                <div class="cart-quantity">

                    <button class="decrease-quantity" data-index="${index}">−</button>

                    <span>${item.quantity}</span>

                    <button class="increase-quantity" data-index="${index}">+</button>

                </div>

                <button class="remove-cart-item" data-index="${index}">
                    REMOVE
                </button>

            </div>
        `;

        cartItemsContainer.appendChild(cartProduct);

    });

    const shipping = subtotal === 0 ? 0 : (subtotal >= 1999 ? 0 : 99);
    const total = subtotal + shipping;

    const subtotalElement = document.getElementById("subtotal");
    const shippingElement = document.getElementById("shipping");
    const totalElement = document.getElementById("total");
    const itemCountElement = document.getElementById("item-count");
    const shippingMessage = document.getElementById("shipping-message");
    const cartCount = document.getElementById("cart-count");

    if (subtotalElement) subtotalElement.textContent = "₹" + subtotal;
    if (shippingElement) shippingElement.textContent = "₹" + shipping;
    if (totalElement) totalElement.textContent = "₹" + total;
    if (itemCountElement) itemCountElement.textContent = totalQuantity;
    if (cartCount) cartCount.textContent = totalQuantity;

    if (shippingMessage) {
        shippingMessage.textContent =
            subtotal >= 1999
                ? "You have unlocked FREE SHIPPING!"
                : subtotal === 0
                    ? "Add products to your bag."
                    : "Add ₹" + (1999 - subtotal) + " more for FREE SHIPPING!";
    }

    // Increase quantity
    document.querySelectorAll(".increase-quantity").forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);
            const cart = getCart();

            cart[index].quantity++;

            saveCart(cart);
            renderCart();

        });

    });

    // Decrease quantity
    document.querySelectorAll(".decrease-quantity").forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);
            const cart = getCart();

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            } else {
                cart.splice(index, 1);
            }

            saveCart(cart);
            renderCart();

        });

    });

    // Remove product
    document.querySelectorAll(".remove-cart-item").forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);
            const cart = getCart();

            cart.splice(index, 1);

            saveCart(cart);
            renderCart();

        });

    });

}


// Checkout button
const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function () {

        const cart = getCart();

        if (cart.length === 0) {
            alert("Your bag is empty!");
            return;
        }

        window.location.href = "checkout.html";

    });

}

renderCart();
