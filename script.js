// ================= SLIDER =================
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide(){
    slideIndex++;
    if(slideIndex >= slides.length){
        slideIndex = 0;
    }
    showSlide(slideIndex);
}

function prevSlide(){
    slideIndex--;
    if(slideIndex < 0){
        slideIndex = slides.length - 1;
    }
    showSlide(slideIndex);
}

// Auto slide
setInterval(nextSlide, 4000);


// ================= GALLERY MODAL =================
function openGallery(element){
    const modal = document.getElementById("imageGalleryModal");
    const mainImage = document.getElementById("galleryMainImage");
    const thumbnails = document.getElementById("galleryThumbnails");

    modal.style.display = "flex";
    mainImage.src = element.src;

    thumbnails.innerHTML = "";

    const parentCard = element.closest(".product-card");
    const hiddenImages = parentCard.querySelectorAll(".hidden-images img");

    hiddenImages.forEach(img => {
        const thumb = document.createElement("img");
        thumb.src = img.src;
        thumb.onclick = function(){
            mainImage.src = this.src;
        };
        thumbnails.appendChild(thumb);
    });
}

function closeGallery(){
    document.getElementById("imageGalleryModal").style.display = "none";
}


// ================= DESCRIPTION MODAL =================
function openDescription(element){
    document.getElementById("descriptionModal").style.display = "flex";
    document.getElementById("descTitle").innerText = element.dataset.title;
    document.getElementById("descPrice").innerText = element.dataset.price;
    document.getElementById("descText").innerText = element.dataset.description;
}

function closeDescription(){
    document.getElementById("descriptionModal").style.display = "none";
}


// ================= CART SYSTEM =================
let cartCount = localStorage.getItem("cartCount") || 0;
document.getElementById("cartCount").innerText = "🛒 " + cartCount;

function addCart(){
    cartCount++;
    localStorage.setItem("cartCount", cartCount);
    document.getElementById("cartCount").innerText = "🛒 " + cartCount;
    alert("Product Added to Cart ✅");
}

// Advanced cart with data
function addCartWithData(button){
    cartCount++;
    localStorage.setItem("cartCount", cartCount);
    document.getElementById("cartCount").innerText = "🛒 " + cartCount;

    const card = button.closest(".product-card");
    const title = card.querySelector("h4").innerText;
    const price = card.querySelector("p").innerText;

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    cartItems.push({title, price});
    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    alert(title + " Added to Cart 🛒");
}


// ================= WISHLIST SYSTEM =================
let wishlistCount = localStorage.getItem("wishlistCount") || 0;
document.getElementById("wishlistCount").innerText = "❤️ " + wishlistCount;

function addWishlist(){
    wishlistCount++;
    localStorage.setItem("wishlistCount", wishlistCount);
    document.getElementById("wishlistCount").innerText = "❤️ " + wishlistCount;
    alert("Added to Wishlist ❤️");
}


// ================= SEARCH SYSTEM =================
document.getElementById("searchInput").addEventListener("keyup", function(){
    const filter = this.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach(card => {
        const title = card.querySelector("h4").innerText.toLowerCase();
        if(title.includes(filter)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
// ===============================
// WISHLIST SYSTEM (AUTO DETECT PRODUCT)
// ===============================

function addWishlist() {

    // Button ज्यावर क्लिक केलं तो शोधतो
    let button = event.target;

    // Parent product card शोधतो
    let card = button.closest(".product-card");

    if (!card) return;

    // Image मधून data attributes घेतो
    let img = card.querySelector("img");

    let title = img.getAttribute("data-title");
    let price = img.getAttribute("data-price");

    // ₹ काढून number बनवतो
    price = price.replace("₹", "");

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    // Duplicate check
    let already = wishlist.find(item => item.title === title);

    if (already) {
        alert("Already in Wishlist ❤️");
        return;
    }

    wishlist.push({
        title: title,
        price: price
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlistCount();

    alert("Added to Wishlist ❤️");
}


// ===============================
// UPDATE HEADER COUNT
// ===============================

function updateWishlistCount() {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let count = wishlist.length;

    let wishlistBtn = document.getElementById("wishlistCount");

    if (wishlistBtn) {
        wishlistBtn.innerHTML = "❤️ " + count;
    }
}


// ===============================
// PAGE LOAD वर count update
// ===============================

document.addEventListener("DOMContentLoaded", function () {
    updateWishlistCount();
});

const products = [
    "Sofa",
    "Luxury Sofa",
    "Wooden Table",
    "Dining Chair",
    "Bed",
    "Wardrobe",
    "Office Chair",
    "TV Unit",
    "Coffee Table",
    "Bookshelf"
];

function showSuggestions() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const suggestionBox = document.getElementById("suggestionBox");

    suggestionBox.innerHTML = "";

    if(input === ""){
        suggestionBox.style.display = "none";
        return;
    }

    const filtered = products.filter(product =>
        product.toLowerCase().includes(input)
    );

    filtered.forEach(item => {
        const div = document.createElement("div");
        div.innerHTML = item;
        div.onclick = function(){
            document.getElementById("searchInput").value = item;
            suggestionBox.style.display = "none";
        }
        suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = filtered.length ? "block" : "none";
}
