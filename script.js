const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const message = document.querySelector("#message").value;

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all the fields.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you for contacting LUMÉA! We'll get back to you soon.");
        form.reset();
    });
}

const productButtons = document.querySelectorAll(".product-button");

const productModal = document.querySelector("#product-modal");
const closeModal = document.querySelector("#close-modal");
const modalProductName = document.querySelector("#modal-product-name");

productButtons.forEach(function(button) {
    button.addEventListener("click", function(event) {
        event.preventDefault();

       const productName = button.dataset.product;
const productPrice = button.dataset.price;
const productDescription = button.dataset.description;

modalProductName.textContent = productName;
document.querySelector("#modal-product-price").textContent = "$" + productPrice;
document.querySelector("#modal-product-description").textContent = productDescription;

productModal.style.display = "flex";
    });
});

if (closeModal) {
    closeModal.addEventListener("click", function() {
        productModal.style.display = "none";
    });
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartButtons = document.querySelectorAll(".add-to-cart");
cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const productName = button.dataset.product;
        const productPrice = Number(button.dataset.price);

        const existingProduct = cart.find(function(item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(productName + " has been added to your cart!");
    });
});
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartTotalSummary = document.querySelector("#cart-total-summary");
if (cartItems && cartTotal) {
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const product = document.createElement("div");

       product.innerHTML = `
   <p class="cart-product-name">${item.name}</p>
   <p class="cart-product-price">$${itemTotal}</p>

<div class="quantity-controls">
    <button class="quantity-minus" data-index="${index}">−</button>
    <span>${item.quantity}</span>
    <button class="quantity-plus" data-index="${index}">+</button>
</div>

<button class="remove-item" data-index="${index}">REMOVE</button>
`;

        cartItems.appendChild(product);
    });

    cartTotal.textContent = total;
    if (cartTotalSummary) {
    cartTotalSummary.textContent = total;
}

    const minusButtons = document.querySelectorAll(".quantity-minus");
    const plusButtons = document.querySelectorAll(".quantity-plus");
    const removeButtons = document.querySelectorAll(".remove-item");

    minusButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const index = button.dataset.index;

            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            location.reload();
        });
    });

    plusButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const index = button.dataset.index;

            cart[index].quantity += 1;

            localStorage.setItem("cart", JSON.stringify(cart));
            location.reload();
        });
    });
    removeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const index = button.dataset.index;

        cart.splice(index, 1);

        localStorage.setItem("cart", JSON.stringify(cart));
        location.reload();
    });
});
}
const checkoutButton = document.querySelector(".checkout-button");

if (checkoutButton) {
    checkoutButton.addEventListener("click", function() {
        alert("Thank you for shopping with LUMÉA! Checkout will be available soon.");
    });
}
const cartLink = document.querySelector('a[href="cart.html"]');

if (cartLink) {
    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartLink.textContent = "Cart (" + totalItems + ")";
}
const modalAddToCart = document.querySelector("#modal-add-to-cart");

if (modalAddToCart) {
    modalAddToCart.addEventListener("click", function() {
        const productName = modalProductName.textContent;
        const productPrice = Number(
            document.querySelector("#modal-product-price").textContent.replace("$", "")
        );

        const existingProduct = cart.find(function(item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

       localStorage.setItem("cart", JSON.stringify(cart));

const totalItems = cart.reduce(function(total, item) {
    return total + item.quantity;
}, 0);

if (cartLink) {
    cartLink.textContent = "Cart (" + totalItems + ")";
}

alert(productName + " has been added to your cart!");

productModal.style.display = "none";
    });
}
if (productModal) {
    productModal.addEventListener("click", function(event) {
        if (event.target === productModal) {
            productModal.style.display = "none";
        }
    });
}