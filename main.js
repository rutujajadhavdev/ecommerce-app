document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      title: "Pink Floral Dress",
      image: "./images/product1.webp",
      text: "A beautiful pink floral dress perfect for summer outings.",
      price: 1000,
    },
    {
      id: 2,
      title: "White Floral Dress",
      image: "./images/product2.jpg",
      text: "A beautiful white floral dress that is perfect for any occasion.",
      price: 2000,
    },
    {
      id: 3,
      title: "Blue Floral Dress",
      image: "./images/product3.jpg",
      text: "A beautiful blue floral dress that is perfect for any occasion.",
      price: 1500,
    },
    {
      id: 4,
      title: "Yellow Floral Dress",
      image: "./images/product4.webp",
      text: "A beautiful yellow floral dress that is perfect for any occasion.",
      price: 2500,
    },
  ];

  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];

  const productList = document.getElementById("product-list");
  const cartDetails = document.getElementById("cart-details");
  const cartItemsDisplay = document.getElementById("cart-items");
  const cartTotalDisplay = document.getElementById("cart-total");
  const popupOverlay = document.getElementById("popup-overlay");

  // Render products
  products.forEach((product) => {
    const newCard = `
    <div class="col">
      <div class="card h-100">
        <img src="${product.image}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${product.title}</h5>
          <p class="card-text">${product.text}</p>
          <p class="card-price" style="font-weight: bold;">Rs.${product.price}</p>
          <p class="card-id" style="font-style: italic;">ProductId: ${product.id}</p>
          <button class="btn btn-primary add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>`;

    productList.innerHTML += newCard;
  });

  productList.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-to-cart")) {
      const card = e.target.closest(".card");

      // Add product to cart
      addToCart(card);
    }
  });

  //Empty Cart Message
  popUpHandler();
  saveCart();

  function addToCart(card) {
    const productPrice = parseInt(
      card.querySelector(".card-price").textContent.replace("Rs.", "")
    );
    const productId = card.querySelector(".card-id").textContent.split(": ")[1];
    cart.push({
      price: productPrice,
      name: card.querySelector(".card-title").textContent,
      id: productId,
    });
    saveCart();
  }

  function renderCart() {
    if (cart.length > 0) {
      const cartTotal = cart.reduce((total, item) => total + item.price, 0);

      //Clear Cart Item Display
      cartItemsDisplay.innerHTML = "";

      cart.forEach((item) => {
        const cartDisplay = document.createElement("div");
        cartDisplay.innerHTML = `
          <h5>${item.name}<button class="delete-item" product-id="${item.id}">❌</button></h5>
          <p>Price: Rs.${item.price}</p>
        `;
        cartItemsDisplay.appendChild(cartDisplay);
      });
      cartTotalDisplay.textContent = `Total: Rs.${cartTotal}`;

      popupOverlay.style.display = "flex";

      document.querySelectorAll(".delete-item").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const productId = e.target.getAttribute("product-id");
          const index = cart.findIndex((item) => item.id === productId);
          if (index > -1) {
            cart.splice(index, 1); // Remove from cart array
          }
          saveCart(); // Save updated cart to localStorage
          renderCart(); // Re-render the cart
        });
      });
    } else {
      cartItemsDisplay.innerHTML = `<h5>Your cart is empty!Add some products</h5>
       <img src="./images/emptyCart.jpg" alt="">`;
      cartTotalDisplay.textContent = "";
      popupOverlay.style.display = "flex";
    }
  }

  function saveCart() {
    localStorage.setItem("cartItems", JSON.stringify(cart));
    cartDetails.innerHTML = `
      <div class="cart-info">
       <button id="pop-up"><img src="./images/cart.png" alt=""></button>
        <div>
          <h5>${cart.length}</h5>
        </div>
      </div>
      `;

    popUpHandler();
  }

  function popUpHandler() {
    const popUp = document.getElementById("pop-up");
    if (popUp) {
      popUp.addEventListener("click", function () {
        renderCart();
      });
    }
  }

  //Close Pop-up
  document.getElementById("close-popup").addEventListener("click", function () {
    document.getElementById("popup-overlay").style.display = "none";
  });
});
