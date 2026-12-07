
const productDetails = document.getElementById("product-details");

const selectedProduct = JSON.parse(
    localStorage.getItem("mystyleSelectedProduct")
);

// Update bag counter
function updateBagCounter() {

    const cart = JSON.parse(
        localStorage.getItem("mystyleCart")
    ) || [];

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;
}

// Display selected product
function displayProduct() {

    if (!selectedProduct) {
        productDetails.innerHTML = `
            <div class="empty-product">
                <h2>NO PRODUCT SELECTED.</h2>
                <p>Please choose a product from our collection.</p>
                <a href="index.html#store">EXPLORE MYSTYLE</a>
            </div>
        `;
        return;
    }

    productDetails.innerHTML = `
        <div class="product-detail-layout">

            <div class="product-detail-image">
                <img src="${selectedProduct.image}"
                     alt="${selectedProduct.name}">
            </div>

            <div class="product-detail-info">

                <p class="small-heading">
                    MYSTYLE / ${selectedProduct.category.toUpperCase()}
                </p>

                <h1>${selectedProduct.name}</h1>

                <p class="detail-price">
                    ₹${selectedProduct.price}
                </p>

                <p class="detail-description">
                    Bring your own attitude to everyday streetwear.
                    Designed for a relaxed look and effortless style.
                </p>

                <label for="detail-colour">SELECT COLOUR</label>

                <select id="detail-colour">
                    ${selectedProduct.colors.map(color =>
                        `<option value="${color}">${color}</option>`
                    ).join("")}
                </select>

                <label for="detail-size">SELECT SIZE</label>

                <select id="detail-size">
                    <option value="">Choose your size</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                </select>

                <button id="detail-add-button">
                    ADD TO BAG +
                </button>

                <p class="detail-note">
                    Streetwear made to express your style.
                </p>

            </div>

        </div>
    `;

    document.getElementById("detail-add-button")
        .addEventListener("click", addProductToBag);

}

// Add selected product to shopping bag
function addProductToBag() {

    const colour = document.getElementById("detail-colour").value;
    const size = document.getElementById("detail-size").value;

    if (!size) {
        alert("Please select your size first!");
        return;
    }

    let cart = JSON.parse(
        localStorage.getItem("mystyleCart")
    ) || [];

    cart.push({
        name: selectedProduct.name,
        price: selectedProduct.price,
        colour: colour,
        size: size,
        quantity: 1
    });

    localStorage.setItem("mystyleCart", JSON.stringify(cart));

    updateBagCounter();

    const button = document.getElementById("detail-add-button");

    button.textContent = "ADDED TO BAG ✓";

    setTimeout(function() {
        button.textContent = "ADD TO BAG +";
    }, 1500);

}

displayProduct();
updateBagCounter();
