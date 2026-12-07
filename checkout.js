
const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const cart = JSON.parse(localStorage.getItem("mystyleCart")) || [];

    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        window.location.href = "index.html";
        return;
    }

    const customerName = document.getElementById("customer-name").value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    const order = {
        orderNumber: "MYS" + Date.now(),
        customer: customerName,
        paymentMethod: payment,
        products: cart,
        orderDate: new Date().toLocaleString()
    };

    localStorage.setItem("mystyleLastOrder", JSON.stringify(order));

    localStorage.removeItem("mystyleCart");

    document.getElementById("checkout-form").style.display = "none";

    document.getElementById("order-message").innerHTML = `
        <h2>ORDER PLACED!</h2>
        <p>Thank you, ${customerName}.</p>
        <p>Your order number is: ${order.orderNumber}</p>
        <p>Payment method: ${payment}</p>
        <p>Welcome to the MYSTYLE family!</p>
        <a href="index.html">CONTINUE SHOPPING</a>
    `;

});
