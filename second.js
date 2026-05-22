let productsContainer = document.getElementById("products")

let messageText = document.getElementById("message")

let searchInput = document.getElementById("search")

let cartCount = document.getElementById("cart-count")

let total = document.getElementById("total")

let allProducts = []

let cart = []

messageText.innerText = "Loading..."

fetch("https://fakestoreapi.com/products")

.then((response) => {

    if(!response.ok){
        throw new Error("API Failed")
    }

    return response.json()
})

.then((data) => {

    messageText.innerText = ""

    allProducts = data

    displayProducts(data)
})

.catch(() => {

    messageText.innerText = "Error Fetching Data"
})

function displayProducts(products){

    productsContainer.innerHTML = ""

    products.forEach((product) => {

        let shortTitle = product.title.slice(0,20)

        let shortDescription = product.description.slice(0,50)

        let card = document.createElement("div")

        card.classList.add("card")

        card.innerHTML = `

            <img src="${product.image}">

            <h3>${shortTitle}...</h3>

            <p>${shortDescription}...</p>

            <p class="price">₹ ${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>

            <button onclick="removeFromCart(${product.id})">
                Remove
            </button>

        `

        productsContainer.appendChild(card)
    })
}

searchInput.addEventListener("keyup", () => {

    let value = searchInput.value.toLowerCase()

    let filteredProducts = allProducts.filter((product) => {

        return product.title.toLowerCase().includes(value)
    })

    displayProducts(filteredProducts)
})

function filterCategory(category){

    if(category === "all"){
        displayProducts(allProducts)
        return
    }

    let filtered = allProducts.filter((product) => {

        return product.category === category
    })

    displayProducts(filtered)
}

function addToCart(id){

    let product = allProducts.find((item) => item.id === id)

    cart.push(product)

    updateCart()
}

function removeFromCart(id){

    let index = cart.findIndex((item) => item.id === id)

    if(index !== -1){

        cart.splice(index,1)
    }

    updateCart()
}

function updateCart(){

    cartCount.innerText = cart.length

    let totalPrice = 0

    cart.forEach((item) => {

        totalPrice += item.price
    })

    total.innerText = totalPrice.toFixed(2)
}