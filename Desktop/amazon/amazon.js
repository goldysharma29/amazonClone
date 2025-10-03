// ======================== CART SYSTEM ========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartBadge = document.querySelector(".cart-badge");
updateCartBadge();

function updateCartBadge() {
    cartBadge.textContent = cart.length;
}

// ======================== ADD TO CART ========================
document.querySelectorAll(".box").forEach((box, index) => {
    const btn = box.querySelector(".add-to-cart");
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent triggering box click
        let product = {
            id: index,
            name: box.querySelector("h2").innerText,
            img: box.querySelector("div").style.backgroundImage
        };
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartBadge();
        showPopup(`${product.name} added to cart!`);
    });
});

// ======================== PRODUCT MODAL (Optional) ========================
document.querySelectorAll(".box").forEach((box, index) => {
    box.addEventListener("click", () => openProductModal(box, index));
});

function openProductModal(box, index) {
    const modal = document.createElement("div");
    modal.className = "product-modal";
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <h2>${box.querySelector("h2").innerText}</h2>
            <div class="modal-img" style="${box.querySelector("div").getAttribute("style")}"></div>
            <button class="add-to-cart">Add to Cart</button>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".close-btn").addEventListener("click", () => modal.remove());

    modal.querySelector(".add-to-cart").addEventListener("click", () => {
        let product = {
            id: index,
            name: box.querySelector("h2").innerText,
            img: box.querySelector("div").style.backgroundImage
        };
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartBadge();
        modal.remove();
        showPopup(`${product.name} added to cart!`);
    });
}

// ======================== CART MODAL ========================
document.querySelector(".nav-cart").addEventListener("click", () => {
    if(cart.length === 0){
        showPopup("Cart is empty!");
        return;
    }

    const modal = document.createElement("div");
    modal.className = "product-modal";
    let itemsHTML = cart.map((item, index) => `
        <div style="display:flex; align-items:center; margin-bottom:10px;">
            <div style="width:50px; height:50px; background-image:${item.img}; background-size:cover; background-position:center; border-radius:5px;"></div>
            <span style="flex:1; margin-left:10px;">${item.name}</span>
            <button class="remove-btn" data-index="${index}" style="background:red; color:white; border:none; padding:5px; cursor:pointer; border-radius:5px;">Remove</button>
        </div>
    `).join("");

    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <h2>Your Cart (${cart.length} items)</h2>
            ${itemsHTML}
        </div>
    `;
    document.body.appendChild(modal);

    // Close modal
    modal.querySelector(".close-btn").addEventListener("click", () => modal.remove());

    // Remove items
    modal.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = e.target.dataset.index;
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartBadge();
            modal.remove();
            showCartModal(); // reopen updated cart
        });
    });
});

function showCartModal() {
    document.querySelector(".nav-cart").click();
}

// ======================== SEARCH FUNCTION ========================
document.querySelector(".nav-search input").addEventListener("input", (e) => {
    let query = e.target.value.toLowerCase();
    document.querySelectorAll(".box").forEach(box => {
        let title = box.querySelector("h2").innerText.toLowerCase();
        box.style.display = title.includes(query) ? "block" : "none";
    });
});

// ======================== BACK TO TOP ========================
document.querySelector(".foot-panel1").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ======================== LOGIN SIMULATION ========================
document.querySelector(".nav-signin").addEventListener("click", () => {
    const loginModal = document.createElement("div");
    loginModal.className = "login-modal";
    loginModal.innerHTML = `
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <h2>Login</h2>
            <input type="text" placeholder="Enter your name" class="login-input"/>
            <button class="login-btn">Login</button>
        </div>
    `;
    document.body.appendChild(loginModal);

    loginModal.querySelector(".close-btn").addEventListener("click", () => loginModal.remove());

    loginModal.querySelector(".login-btn").addEventListener("click", () => {
        let name = loginModal.querySelector(".login-input").value.trim();
        if (name) {
            localStorage.setItem("username", name);
            document.querySelector(".nav-signin span").innerText = `Hello, ${name}`;
            loginModal.remove();
        } else {
            alert("Please enter a valid name");
        }
    });
});

// ======================== AUTO LOGIN CHECK ========================
window.addEventListener("DOMContentLoaded", () => {
    let username = localStorage.getItem("username");
    if (username) {
        document.querySelector(".nav-signin span").innerText = `Hello, ${username}`;
    }
});

// ======================== SIMPLE POPUP ========================
function showPopup(message){
    const popup = document.createElement("div");
    popup.style.position = "fixed";
    popup.style.bottom = "20px";
    popup.style.right = "20px";
    popup.style.background = "orange";
    popup.style.color = "black";
    popup.style.padding = "10px 20px";
    popup.style.borderRadius = "8px";
    popup.style.zIndex = "1000";
    popup.innerText = message;
    document.body.appendChild(popup);
    setTimeout(()=> popup.remove(), 1500);
}
