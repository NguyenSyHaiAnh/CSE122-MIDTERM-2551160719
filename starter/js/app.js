// Bài thi CSE122: viết JavaScript tại đây.
let cartCount = 0;
function addToCart() {
  cartCount = cartCount + 1;
  document.getElementById("cart-count").textContent = cartCount;
}

function removeFromCart() {
  if (cartCount > 0) {
    cartCount = cartCount - 1;
    document.getElementById("cart-count").textContent = cartCount;
}
}

function clearCart() {
  cartCount = 0;
  document.getElementById("cart-count").textContent = cartCount;
}

function checkout() {
  if (cartCount > 0) {
    alert("Cảm ơn bạn đã mua hàng! Số lượng sản phẩm trong giỏ hàng: " + cartCount);
    clearCart();
  } else {
    alert("Giỏ hàng của bạn đang trống!");
  }
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;

const checkoutForm = document.getElementById("checkout-form");
checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

    const fullName = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (fullName && email && phone) {
        if (!emailRegex.test(email)) {
            alert("Vui lòng nhập email hợp lệ.");
            return;
        }
        if (!phoneRegex.test(phone)) {
            alert("Vui lòng nhập số điện thoại hợp lệ (10 chữ số).");
            return;
        }
        alert("Cảm ơn bạn đã đăng ký! Thông tin của bạn đã được gửi.");
        checkoutForm.reset(); 
    } else {
        alert("Vui lòng điền đầy đủ thông tin.");
    }
});

const cartItems = [];
const cartItemsElement = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");

function formatCartPrice(price) {
  return price.toLocaleString("vi-VN") + " đ";
}

function renderCart() {
  cartItemsElement.replaceChildren();
  let total = 0;
  let quantityTotal = 0;

  cartItems.forEach(function(item, index) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    quantityTotal += item.quantity;

    const row = document.createElement("tr");
    row.innerHTML =
      '<td><div class="d-flex align-items-center">' +
      '<img class="cart-item-image" src="' + item.image + '" alt="">' +
      '<span class="cart-item-name"></span></div></td>' +
      '<td>' + formatCartPrice(item.price) + '</td>' +
      '<td><div class="cart-quantity">' +
      '<button type="button" data-cart-action="decrease" data-cart-index="' + index + '" aria-label="Giảm số tháng">−</button>' +
      '<span>' + item.quantity + '</span>' +
      '<button type="button" data-cart-action="increase" data-cart-index="' + index + '" aria-label="Tăng số tháng">+</button>' +
      '</div></td>' +
      '<td class="cart-line-total">' + formatCartPrice(lineTotal) + '</td>' +
      '<td><button type="button" class="cart-remove" data-cart-action="remove" data-cart-index="' + index + '">Xóa</button></td>';
    row.querySelector(".cart-item-name").textContent = item.name;
    cartItemsElement.appendChild(row);
  });

  cartTotalElement.textContent = formatCartPrice(total);
  cartCount = quantityTotal;
  document.querySelector("#cart-btn #cart-count").textContent = quantityTotal;
}

document.addEventListener("click", function(event) {
  const addButton = event.target.closest(".card .btn");
  if (addButton) {
    const card = addButton.closest(".card");
    const name = card.querySelector(".card-title").textContent.trim();
    const priceText = card.querySelector(".card-body p[style]").textContent;
    const price = Number(priceText.replace(/\D/g, ""));
    const image = card.querySelector(".card-img-top").getAttribute("src");
    const existingItem = cartItems.find(function(item) {
      return item.name === name;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ name: name, price: price, image: image, quantity: 1 });
    }

    renderCart();
    return;
  }

  const actionButton = event.target.closest("[data-cart-action]");
  if (actionButton) {
    const index = Number(actionButton.dataset.cartIndex);
    const item = cartItems[index];

    if (actionButton.dataset.cartAction === "increase") {
      item.quantity += 1;
    } else if (actionButton.dataset.cartAction === "decrease") {
      item.quantity = Math.max(1, item.quantity - 1);
    } else if (actionButton.dataset.cartAction === "remove") {
      cartItems.splice(index, 1);
    }

    renderCart();
  } else if (event.target.closest("#clear-cart")) {
    cartItems.length = 0;
    renderCart();
  }
});

