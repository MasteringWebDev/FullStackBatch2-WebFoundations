import signup from './modules/user.js'
import { getAllProducts, getFilteredProducts } from './modules/product.js'

function registerFromPromotion() {
  console.log('User registered from promotion')
  signup()
}

document.getElementById('registerFromPromotion-btn').addEventListener('click', registerFromPromotion)
document.getElementById('showAllProducts-btn').addEventListener('click', getAllProducts)
document.getElementById('showFilteredProducts-btn').addEventListener('click', getFilteredProducts)