/* ----------- PRODUCT MODULE ----------- */
function getAllProducts() {
  console.log('All products fetched')
}

function getFilteredProducts() {
  console.log('Filtered products fetched')
}

function getProductDetails() {
  console.log('Product details fetched')
}

document.getElementById('getAllProducts-btn').addEventListener('click', getAllProducts)
document.getElementById('getFilteredProducts-btn').addEventListener('click', getFilteredProducts)
document.getElementById('getProductDetails-btn').addEventListener('click', getProductDetails)

export { getAllProducts, getFilteredProducts }