/* ----------- ORDER MODULE ----------- */
function confirmOrder() {
  console.log('Order confirmed')
}

function cancelOrder() {
  console.log('Order cancelled')
}

document.getElementById('confirmOrder-btn').addEventListener('click', confirmOrder)
document.getElementById('cancelOrder-btn').addEventListener('click', cancelOrder)