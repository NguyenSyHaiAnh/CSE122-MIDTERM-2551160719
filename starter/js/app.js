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

