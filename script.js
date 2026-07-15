//Task1
let products = [
    { id: 1, title: "Laptop", price: 55000, category: "electronics", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400", description: "High-performance laptop with 16GB RAM and 512GB SSD.",rating: 4.8 },
    { id: 2, title: "Mobile", price: 25000, category: "electronics",image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400", description: "5G smartphone with a powerful processor, 128GB storage, long-lasting battery,and excellent camera quality.",rating: 4.6 },
    { id: 3, title: "Keyboard", price: 1500, category: "electronics", image: "https://images.unsplash.com/photo-1635987391914-cb84b567e68f?w=400", description: "Ergonomic USB keyboard with soft keys, comfortable typing experience,and build quality.",rating: 4.5 },
    { id: 4, title: "Mouse", price: 700, category: "electronics", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400", description: "Wireless optical mouse with adjustable DPI, smooth tracking, and comfortable grip for daily use.",rating: 4.4 },
    { id: 5, title: "T-Shirt", price: 500, category: "men's clothing", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400", description: "Premium cotton T-shirt with a comfortable fit, breathable fabric, and stylish casual design.", rating: 4.3 },
    { id: 6, title: "Jeans", price: 1000, category: "men's clothing", image: "https://images.unsplash.com/photo-1714729382668-7bc3bb261662?w=400", description: "Slim-fit denim jeans made from high-quality fabric for comfort, durability, and everyday wear.",rating: 4.5 },
    { id: 7, title: "Saree", price: 2000, category: "women's clothing", image: "https://images.unsplash.com/photo-1705475815904-9955cd589e4b?w=400", description: "Elegant traditional saree with beautiful patterns, lightweight fabric, and a graceful appearance.",rating: 4.7 },
    { id: 8, title: "Dress", price: 1500, category: "women's clothing", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400", description: "Stylish women's dress made from soft fabric, ideal for casual outings and special occasions.", rating: 4.6 },
    { id: 9, title: "Gold Ring", price: 15000, category: "jewelery", image: "https://images.unsplash.com/photo-1584115838497-f317f7455abe?w=400", description: "Elegant gold ring with a classic design, crafted with fine finishing for a premium look.",rating: 4.9 }
]
let cart = []
let productList = document.getElementById("productList")
let searchBox = document.getElementById("searchBox")
function displayProducts(productArray) {
    productList.innerHTML = ""
    if (productArray.length === 0) {
        productList.innerHTML = "<h3>No Products Found</h3>"
        return
    }
    productArray.forEach(product => {
    productList.innerHTML += `
        <div class="product">
            <img
                src="${product.image}"
                class="productImage"
                data-id="${product.id}"
                width="150"
                height="150">
            <h3>${product.title}</h3>
            <p>Price: ₹${product.price}</p>
            <button class="addCart" data-id="${product.id}">Add to Cart</button>
        </div>
    `
})
}
displayProducts(products)
searchBox.addEventListener("keyup", function () {
    let searchText = searchBox.value.toLowerCase()
    let filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchText))
        displayProducts(filteredProducts)
    })

//Task2
document.getElementById("all").addEventListener("click", function () {
    displayProducts(products)
})
document.getElementById("mens").addEventListener("click", function () {
    let filteredProducts = products.filter(function(product) {
        return product.category === "men's clothing";
    })
    displayProducts(filteredProducts);
})
document.getElementById("womens").addEventListener("click", function () {
    let filteredProducts = products.filter(function(product) {
        return product.category === "women's clothing";
    })
    displayProducts(filteredProducts)
})
document.getElementById("jewelery").addEventListener("click", function () {
    let filteredProducts = products.filter(function(product) {
        return product.category === "jewelery"
    })
    displayProducts(filteredProducts)
})
document.getElementById("electronics").addEventListener("click", function () {
    let filteredProducts = products.filter(function(product) {
        return product.category === "electronics"
    })
    displayProducts(filteredProducts)
})

//Task3
document.getElementById("lowToHigh").addEventListener("click", () => {
    let sortedProducts = [...products].sort((a, b) => a.price - b.price)
    displayProducts(sortedProducts)
})
document.getElementById("highToLow").addEventListener("click", () => {
    let sortedProducts = [...products].sort((a, b) => b.price - a.price)
    displayProducts(sortedProducts)
})

//Task4
productList.addEventListener("click", function (event) {
    if (event.target.classList.contains("productImage")) {
        let id = event.target.dataset.id
        let selectedProduct = products.find(function (product) {
            return product.id === Number(id)
        })
        document.getElementById("modalImage").src = selectedProduct.image
        document.getElementById("modalTitle").textContent = selectedProduct.title
        document.getElementById("modalDescription").textContent = selectedProduct.description
        
        document.getElementById("modalPrice").textContent =
            "Price : ₹" + selectedProduct.price
            
        document.getElementById("modalRating").textContent =
            "Rating : " + selectedProduct.rating
            
        document.getElementById("modalCategory").textContent =
            "Category : " + selectedProduct.category
            
        document.getElementById("modal").style.display = "flex"
        }
        if (event.target.classList.contains("addCart")) {
            let id = Number(event.target.dataset.id)
            addToCart(id)
        }
    })
    document.getElementById("closeBtn").addEventListener("click", function () {
        document.getElementById("modal").style.display = "none"
})
window.addEventListener("click", function (event) {
    let modal = document.getElementById("modal")
    if (event.target === modal) {
        modal.style.display = "none"
    }
})

//Task5 

function addToCart(id){
    let product = products.find(function(product){
        return product.id === id
    })
    let index = cart.findIndex(function(item){
        return item.id === id
    })
    if(index !== -1){
        cart[index].quantity++
    }
    else{
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        })
    }
    updateCart()
}
function updateCart(){
    let totalItems = cart.reduce(function(sum,item){
        return sum + item.quantity
    },0)
document.getElementById("cartCount").textContent = totalItems
    let cartItems = document.getElementById("cartItems")
    cartItems.innerHTML = ""
    cart.forEach(function(item){
        cartItems.innerHTML += `
        <div class="cartProduct">
            <h3>${item.title}</h3>
            <p>Quantity : ${item.quantity}</p>
            <p>Total Price : ₹${item.price * item.quantity}</p>
        </div>
        `
    })
    let grandTotal = cart.reduce(function(total,item){
        return total + (item.price * item.quantity)
    },0)
    document.getElementById("grandTotal").textContent ="Grand Total : ₹" + grandTotal
}