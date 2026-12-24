// Bài thi CSE122: viết JavaScript tại đây.
let cartCount = 0;
function addToCart() {
  cartCount = cartCount + 1;
  document.getElementById("cart-count").textContent = cartCount;
}