
let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    document.getElementById("cart-count").innerText = cart.length;

    alert(name + " berhasil ditambahkan ke Cart! 💜");
}

function showCart() {
    if (cart.length === 0) {
        alert("Your cart is still empty! 🛍️");
        return;
    }

    let message = "YOUR BTS MERCH CART 💜\n\n";
    let total = 0;

    cart.forEach(function(item, index) {
        message += (index + 1) + ". " + item.name +
            " - Rp " + item.price.toLocaleString("id-ID") + "\n";

        total += item.price;
    });

    message += "\nTotal: Rp " + total.toLocaleString("id-ID");

    alert(message);
}

function searchProduct() {
    let input = document.getElementById("search").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {
        let name = product.getAttribute("data-name").toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}
