import './style.css'
import { products } from './products'
import { addToCart, updateCartUI } from './cart'

const app = document.querySelector("#app")

app.innerHTML = `

<h1>E-Commerce Store</h1>

<div class="navbar">
  <button id="home-btn">Home</button>
  <button id="cart-btn">Cart (<span id="cart-count">0</span>)</button>
</div>

<div id="content"></div>

`

const content = document.querySelector("#content")

function showProducts(){

  content.innerHTML = `<div id="product-list"></div>`

  const productList = document.querySelector("#product-list")

  products.forEach(product => {

    const div = document.createElement("div")
    div.classList.add("card")

    div.innerHTML = `
      <img src="${product.image}" width="150">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button>Add to Cart</button>
    `

    div.querySelector("button").addEventListener("click", () => {
      addToCart(product)
    })

    productList.appendChild(div)

  })

}

function showCart(){

  content.innerHTML = `
    <h2>Your Cart</h2>
    <div id="cart-items"></div>
  `

  updateCartUI()

}

document.querySelector("#home-btn").addEventListener("click", showProducts)
document.querySelector("#cart-btn").addEventListener("click", showCart)

showProducts()