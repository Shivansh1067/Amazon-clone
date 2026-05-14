// CART FUNCTIONALITY

let cartCount = 0;

const cartDisplay = document.getElementById("cartCount");

const buttons = document.querySelectorAll(".addCartBtn");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        cartCount++;

        cartDisplay.innerText = cartCount;

        alert("Product added to cart!");
    });
});


// SEARCH FUNCTIONALITY

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const products = document.querySelectorAll(".product-card");

searchBtn.addEventListener("click", () => {

    const searchValue = searchInput.value.toLowerCase();

    products.forEach((product) => {

        const productName = product
            .querySelector("h3")
            .innerText
            .toLowerCase();

        if(productName.includes(searchValue)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }
    });
});