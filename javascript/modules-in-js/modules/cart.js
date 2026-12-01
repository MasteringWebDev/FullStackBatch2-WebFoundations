/* ----------- CART MODULE ----------- */
var count = 0

function addToCart() {
  count++
  document.getElementById('cart-count').innerText = count
  console.log('Product added to cart')
}

function removeFromCart() {
  count--
  document.getElementById('cart-count').innerText = count
  console.log('Product removed from cart')
}

document.getElementById('addToCart-btn').addEventListener('click', addToCart)
document.getElementById('removeFromCart-btn').addEventListener('click', removeFromCart)