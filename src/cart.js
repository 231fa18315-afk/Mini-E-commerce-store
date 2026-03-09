let cart = [];

export function addToCart(product) {
  cart.push(product);
  updateCartUI();
}

export function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

export function getCart() {
  return cart;
}

export function updateCartUI() {

  const cartItems = document.querySelector("#cart-items")
  const cartCount = document.querySelector("#cart-count")

  if(!cartItems) return

  cartItems.innerHTML = ""

  cart.forEach(item => {

    const div = document.createElement("div")

    div.innerHTML = `
      <p>${item.name} - ₹${item.price}</p>
      <button data-id="${item.id}">Remove</button>
    `

    div.querySelector("button").addEventListener("click", () => {
      removeFromCart(item.id)
    })

    cartItems.appendChild(div)

  })

  cartCount.textContent = cart.length
}