
const hangers = document.querySelectorAll(".hanger");
const collectionArea = document.getElementById("collection-area");

// Different products for every clothing category
const products = {
    shirts: [
        {
            name: "Oversized Street Shirt",
            price: 1299,
            image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "White", "Beige"]
        },
        {
            name: "Urban Casual Shirt",
            price: 1499,
            image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85",
            colors: ["Blue", "Brown", "Black"]
        }
    ],

    tshirts: [
        {
            name: "Oversized Graphic Tee",
            price: 899,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
            colors: ["White", "Black", "Grey"]
        },
        {
            name: "Street Essential Tee",
            price: 799,
            image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=85",
            colors: ["White", "Beige", "Black"]
        }
    ],

    hoodies: [
        {
            name: "Classic Street Hoodie",
            price: 1499,
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Grey", "Brown"]
        },
        {
            name: "Oversized Everyday Hoodie",
            price: 1699,
            image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=700&q=85",
            colors: ["Grey", "Black", "Cream"]
        }
    ],

    sweatshirts: [
        {
            name: "Minimal Sweatshirt",
            price: 1199,
            image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=700&q=85",
            colors: ["Grey", "White", "Black"]
        },
        {
            name: "Street Graphic Sweatshirt",
            price: 1399,
            image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Brown", "Grey"]
        }
    ],

    jeans: [
        {
            name: "Baggy Fit Denim",
            price: 1799,
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85",
            colors: ["Blue", "Black", "Light Blue"]
        },
        {
            name: "Relaxed Wide Leg Jeans",
            price: 1899,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
            colors: ["Blue", "Grey", "Black"]
        }
    ],

    tracks: [
        {
            name: "Everyday Track Pants",
            price: 999,
            image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Grey", "Navy"]
        },
        {
            name: "Relaxed Street Joggers",
            price: 1199,
            image: "https://images.unsplash.com/photo-1506629905607-d9a1d1e7a1b5?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Olive", "Grey"]
        }
    ],

    jackets: [
        {
            name: "Urban Street Jacket",
            price: 2199,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Brown", "Olive"]
        },
        {
            name: "Classic Casual Jacket",
            price: 2499,
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85",
            colors: ["Black", "Beige", "Grey"]
        }
    ]
};


// Display products when a hanger is clicked
function showCollection(category) {

    const categoryProducts = products[category];

    if (!categoryProducts) return;

    collectionArea.innerHTML = `
        <h2 class="collection-title">
            ${category.toUpperCase()} COLLECTION
        </h2>

        <div class="collection-products">

            ${categoryProducts.map((product, index) => `
                <div class="store-product">

                    <div class="store-product-image"
     onclick="openProduct('${category}', ${index})"
     style="cursor: pointer;">

    <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
    >

                    </div>

                    <div class="store-product-info">

                        <h3>${product.name}</h3>

                        <p class="product-price">
                            ₹${product.price}
                        </p>

                        <label>COLOUR</label>

                        <select class="colour-select">
                            ${product.colors.map(color =>
                                `<option value="${color}">${color}</option>`
                            ).join("")}
                        </select>

                        <label>SIZE</label>

                        <select class="size-select">
                            <option value="XS">XS</option>
                            <option value="S">S</option>
                            <option value="M" selected>M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                            <option value="XXL">XXL</option>
                        </select>

                        <button
                            class="product-add-button"
                            data-category="${category}"
                            data-index="${index}">
                            ADD TO BAG +
                        </button>

                    </div>
                </div>
            `).join("")}

        </div>
    `;


    // Add products to shopping bag
    const addButtons = collectionArea.querySelectorAll(".product-add-button");

    addButtons.forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);
            const category = this.dataset.category;
            const product = products[category][index];

            const card = this.closest(".store-product");

            const colour = card.querySelector(".colour-select").value;
            const size = card.querySelector(".size-select").value;

            let cart = JSON.parse(localStorage.getItem("mystyleCart")) || [];

            cart.push({
                name: product.name,
                price: product.price,
                image: product.image,
                colour: colour,
                size: size,
                quantity: 1
            });

            localStorage.setItem("mystyleCart", JSON.stringify(cart));

            updateCartCount();

            this.textContent = "ADDED TO BAG ✓";

        });

    });

}


// Hanger click animation and category display
// Hanger click animation and category display
hangers.forEach(hanger => {

    hanger.addEventListener("click", function () {

        hangers.forEach(item => {
            item.classList.remove("active");
            item.classList.remove("rack-moving");
        });

        this.classList.add("active");
        this.classList.add("rack-moving");

        const category = this.dataset.category;

        setTimeout(() => {

            showCollection(category);

            this.classList.remove("rack-moving");

            setTimeout(() => {
    const targetPosition =
        collectionArea.getBoundingClientRect().top + window.scrollY - 100;

    window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
    });
}, 100);

// Update shopping bag count
function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("mystyleCart")) || [];

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

}

updateCartCount();
function openProduct(category, index) {

    const product = products[category][index];

    localStorage.setItem(
        "mystyleSelectedProduct",
        JSON.stringify({
            ...product,
            category: category
        })
    );

    window.location.href = "product.html";
}
