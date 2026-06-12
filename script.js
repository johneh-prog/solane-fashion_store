   /* Products  Modal  */

const productGrids = document.getElementById("productGrids");


const products = [
  {name: "Linen Casual Shirt", price: 49.99, category: "men", image: "images/1.png", sizes: "S, M, L, XL", desc: "Breathable linen shirt perfect for warm days. A wardrobe essential for every man."},
  {name: "Slim Fit Chinos", price: 54.99, category: "men", image: "images/2.png", sizes: "28, 30, 32, 34, 36", desc: "Modern slim fit chinos with stretch fabric for all-day comfort and style."},
  {name: "Classic Leather Jacket", price: 129.99, category: "men", image: "images/3.png", sizes: "S, M, L, XL", desc: "Premium leather jacket with a timeless design. Perfect for any casual occasion."},
  {name: "White Leather Sneakers", price: 79.99, category: "men", image: "images/4.png", sizes: "40, 41, 42, 43, 44, 45", desc: "Clean and classic white leather sneakers. Pairs well with any outfit."},
  {name: "Smart Casual Blazer", price: 109.99, category: "men", image: "images/5.png", sizes: "S, M, L, XL, XXL", desc: "Elevate your look with this smart casual blazer. Perfect for work or evening out."},
  {name: "Floral Wrap Dress", price: 64.99, category: "women", image: "images/6.png", sizes: "XS, S, M, L, XL", desc: "Elegant floral wrap dress that flatters every figure. Perfect for any occasion."},
  {name: "Steel Blue Shirt", price: 59.99, category: "women", image: "images/7.png", sizes: "XS, S, M, L, XL", desc: "Relaxed fit steel blue shirt with a modern cut. Easy to style for any look."},
  {name: "Wide Leg Trousers", price: 52.99, category: "women", image: "images/8.png", sizes: "XS, S, M, L, XL", desc: "Chic wide leg trousers in warm camel tone. Comfortable and effortlessly stylish."},
  {name: "Brown Leather Handbag", price: 94.99, category: "women", image: "images/9.png", sizes: "One Size", desc: "Premium brown leather handbag with inner pockets. A luxurious everyday accessory."},
  {name: "Knit Cardigan", price: 48.99, category: "women", image: "images/10.png", sizes: "XS, S, M, L, XL", desc: "Cozy knit cardigan in warm earth tones. The perfect layering piece for any season."},
  {name: "Suede Ankle Boots", price: 119.99, category: "women", image: "images/11.png", sizes: "36, 37, 38, 39, 40, 41", desc: "Premium suede ankle boots with a low heel. A timeless wardrobe staple."},
  {name: "Premium White Sneakers", price: 89.99, category: "women", image: "images/12.png", sizes: "36, 37, 38, 39, 40, 41", desc: "Lightweight premium sneakers with cushioned sole. Comfortable for all-day wear."},
  {name: "Nude Strappy Sandals", price: 74.99, category: "women", image: "images/13.png", sizes: "36, 37, 38, 39, 40", desc: "Elegant nude strappy sandals with a slight heel. Perfect for special occasions."},
  {name: "Brown Leather Loafers", price: 99.99, category: "women", image: "images/14.png", sizes: "36, 37, 38, 39, 40, 41", desc: "Classic brown leather loafers with a polished finish. Versatile and sophisticated."},
  {name: "Platform Fashion Boots", price: 109.99, category: "women", image: "images/15.png", sizes: "36, 37, 38, 39, 40, 41", desc: "Bold platform fashion boots that make a statement. Perfect for any edgy look."},
  {name: "Gold Chain Necklace", price: 39.99, category: "women", image: "images/16.png", sizes: "One Size", desc: "Delicate gold chain necklace with a timeless design. The perfect finishing touch."},
  {name: "Brown Leather Belt", price: 34.99, category: "men", image: "images/17.png", sizes: "S, M, L, XL", desc: "Classic brown leather belt with a polished buckle. A must-have accessory for men."},
  {name: "Silk Fashion Scarf", price: 29.99, category: "women", image: "images/18.png", sizes: "One Size", desc: "Luxurious silk fashion scarf with a vibrant pattern. Style it multiple ways."},
  {name: "Brown Leather Watch", price: 149.99, category: "men", image: "images/19.png", sizes: "One Size", desc: "Sophisticated brown leather watch with a classic dial. Timeless elegance on your wrist."},
  {name: "Gold Hoop Earrings", price: 24.99, category: "women", image: "images/20.png", sizes: "One Size", desc: "Classic gold hoop earrings that go with everything. Lightweight and comfortable."},
  {name: "Kids Denim Jacket", price: 34.99, category: "kids", image: "images/21.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Durable and stylish denim jacket for active kids. Machine washable and long lasting."},
  {name: "Girls Floral Dress", price: 29.99, category: "kids", image: "images/22.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Adorable floral dress for little girls. Soft fabric and easy to wear for any occasion."},
  {name: "Kids Casual Sneakers", price: 27.99, category: "kids", image: "images/23.png", sizes: "28, 29, 30, 31, 32, 33", desc: "Lightweight and colorful sneakers designed for growing feet. Durable and comfortable."},
  {name: "Boys Polo Shirt", price: 19.99, category: "kids", image: "images/24.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Classic boys polo shirt in fun stripes. Easy to wash and perfect for everyday wear."},
  {name: "Girls Tutu Skirt", price: 22.99, category: "kids", image: "images/25.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Cute and fluffy tutu skirt for little girls. Perfect for parties and special occasions."},
  
  // ===== MEN (8 more) =====
{name: "Cargo Pants", price: 59.99, category: "men", image: "images/26.png", sizes: "28, 30, 32, 34, 36", desc: "Rugged yet stylish cargo pants with multiple pockets. Perfect for casual and outdoor wear."},
{name: "Classic Polo Shirt", price: 39.99, category: "men", image: "images/27.png", sizes: "S, M, L, XL, XXL", desc: "Clean and classic polo shirt for every occasion. Soft fabric with a comfortable fit."},
{name: "Men Denim Jacket", price: 89.99, category: "men", image: "images/28.png", sizes: "S, M, L, XL", desc: "Timeless denim jacket with a modern cut. A versatile layering piece for any outfit."},
{name: "Oxford Dress Shoes", price: 119.99, category: "men", image: "images/29.png", sizes: "40, 41, 42, 43, 44, 45", desc: "Premium oxford dress shoes with a polished finish. Perfect for formal and smart casual looks."},
{name: "Men Hoodie", price: 54.99, category: "men", image: "images/30.png", sizes: "S, M, L, XL, XXL", desc: "Cozy and comfortable hoodie for everyday wear. Soft fleece interior keeps you warm."},
{name: "Jogger Pants", price: 44.99, category: "men", image: "images/31.png", sizes: "S, M, L, XL, XXL", desc: "Relaxed fit jogger pants with elastic waistband. Perfect for lounging or casual outings."},
{name: "Men Formal Shoes", price: 134.99, category: "men", image: "images/32.png", sizes: "40, 41, 42, 43, 44, 45", desc: "Elegant formal shoes crafted from premium leather. Make a lasting impression at any event."},
{name: "Bucket Hat", price: 19.99, category: "men", image: "images/33.png", sizes: "S/M, L/XL", desc: "Trendy bucket hat for sun protection and style. A must-have accessory for any casual look."},

// ===== WOMEN (7 more) =====
{name: "Mini Skirt", price: 34.99, category: "women", image: "images/34.png", sizes: "XS, S, M, L, XL", desc: "Chic and versatile mini skirt in a classic cut. Easy to style for day or night looks."},
{name: "Women Blazer", price: 84.99, category: "women", image: "images/35.png", sizes: "XS, S, M, L, XL", desc: "Sharp and sophisticated women blazer. Perfect for work, events or smart casual outfits."},
{name: "Bodycon Dress", price: 69.99, category: "women", image: "images/36.png", sizes: "XS, S, M, L, XL", desc: "Figure-hugging bodycon dress for a bold and confident look. Perfect for evenings out."},
{name: "Crossbody Bag", price: 79.99, category: "women", image: "images/37.png", sizes: "One Size", desc: "Compact and stylish crossbody bag with adjustable strap. Perfect for everyday use."},
{name: "Women Denim Jacket", price: 74.99, category: "women", image: "images/38.png", sizes: "XS, S, M, L, XL", desc: "Classic women denim jacket with a flattering fit. A timeless wardrobe staple."},
{name: "High Heels", price: 89.99, category: "women", image: "images/39.png", sizes: "36, 37, 38, 39, 40, 41", desc: "Elegant high heels with a sleek design. Perfect for formal occasions and evening events."},
{name: "Sport Leggings", price: 44.99, category: "women", image: "images/40.png", sizes: "XS, S, M, L, XL", desc: "High performance sport leggings with moisture wicking fabric. Perfect for gym and yoga."},

// ===== KIDS (5 more) =====
{name: "Kids Hoodie", price: 24.99, category: "kids", image: "images/41.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Super soft kids hoodie with a cozy fit. Perfect for cool days and outdoor activities."},
{name: "Kids Jogger Pants", price: 19.99, category: "kids", image: "images/42.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Comfortable kids jogger pants with elastic waistband. Easy to wear and machine washable."},
{name: "Kids Summer Dress", price: 24.99, category: "kids", image: "images/43.png", sizes: "3-4Y, 5-6Y, 7-8Y, 9-10Y", desc: "Bright and cheerful summer dress for little girls. Lightweight fabric perfect for warm days."},
{name: "Kids Sandals", price: 22.99, category: "kids", image: "images/44.png", sizes: "28, 29, 30, 31, 32, 33", desc: "Comfortable kids sandals with adjustable straps. Perfect for beach and summer outings."},
{name: "Kids Cap", price: 14.99, category: "kids", image: "images/45.png", sizes: "One Size", desc: "Fun and colorful kids cap for sun protection. Adjustable strap fits all head sizes."},
  
];


let bookmarkCount = 0;
function renderProducts(list){
  
  productGrids.innerHTML = ""; // clear grid
  
  if(list.length === 0){
    productGrids.innerHTML = `<p>No products found </p>`;
    return;
  }
  
  list.forEach(product => {
   const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
  <div class="card-image">
    <img src="${product.image}" alt="${product.name}">
  </div>
  <p class="product-name">${product.name}</p>
  <p>$${product.price}</p>
  <i class="fa-regular fa-heart heart-icon"></i>`;

  /* Add To Cart Section */
  
    card.addEventListener("click", event => {
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      document.body.style.overflow = "hidden";
      
      const cartCont = document.createElement("div");
      cartCont.className = "cart-cont";
      cartCont.innerHTML = `
      <div class="modal-wrapper">
        <button class="close-modal">×</button>
        <div class="cart-image">
          <img src="${product.image}">
        </div>
        <p class="cart-name">Product: ${product.name}</p>
        <p class="cart-desc">Description: ${product.desc}</p>
        <p class="cart-sizes">Sizes: ${product.sizes}</p>
        <p class="cart-category">Category: ${product.category}</p>
        <p class="cart-price">Price: $${product.price}</p>
        <div class="cart-actions">
          <div class="qtn-controls">
            <p>Quantity:</p>
            <button class="qtn-btn minus">–</button>
            <span class="qtn-num">1</span>
            <button class="qtn-btn plus">+</button>
          </div>
          <button class="add-to-cart">Add To Cart
          </button>
        </div>
      </div>
      `;
      let quantity = 1;
      const qtnDecrement = cartCont.querySelector(".minus");
      const qtnDisplay = cartCont.querySelector(".qtn-num");
      const qtnIncrement = cartCont.querySelector(".plus")
      qtnDecrement.addEventListener("click", event =>{
        event.stopPropagation();
        if(quantity > 1)quantity--;
        qtnDisplay.textContent = quantity;
      });
      qtnIncrement.addEventListener("click", event => {
        event.stopPropagation();
        quantity++;
        qtnDisplay.textContent = quantity;
      });
      document.body.appendChild(overlay);
      document.body.appendChild(cartCont);
      const addToCartBtn = cartCont.querySelector(".add-to-cart");
      addToCartBtn.addEventListener("click", event => {
       event.stopPropagation();
      addToCart(product, quantity);
      overlay.remove();
      cartCont.remove();
      document.body.style.overflow = "";
    });
      
    /* Close the cart-Cont */
      overlay.addEventListener("click", event=>{
        document.body.style.overflow = "";
        overlay.remove();
        cartCont.remove();
      });
      const closeModal = cartCont.querySelector(".close-modal");
      closeModal.addEventListener("click", event =>{
        event.stopPropagation();
        document.body.style.overflow = "";
        overlay.remove();
        cartCont.remove();
      });
      
      
      
    });
  
  
  /*  Bookmark   */
  const heartIcon = card.querySelector(".heart-icon");
  
  heartIcon.addEventListener("click", (event) => {
    event.stopPropagation();
    heartIcon.classList.toggle("fa-regular");
    heartIcon.classList.toggle("fa-solid");
    if(heartIcon.classList.contains("fa-solid")){
      bookmarkCount ++;
      heartIcon.style.color = "brown";
    }
    else{
      heartIcon.style.color = "";
      bookmarkCount --;
    }
    const bookmarkNum = document.getElementById("bookmark-num");
    if (bookmarkCount > 0) {
      bookmarkNum.classList.add("show-num");
    }
    else {
      bookmarkNum.classList.remove("show-num");
    }
    bookmarkNum.textContent = bookmarkCount;
    
  });
  
  productGrids.appendChild(card);
    
});
};


function filterProducts(category){
  let filtered = category === "all" 
    ? products 
    : products.filter(p => p.category === category);
  
  renderProducts(filtered); // call render with filtered list
};

const catBtns = document.querySelectorAll(".cat-btn");

catBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    catBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterProducts(btn.dataset.cat);
  });
});

renderProducts(products); // show all on page load



/*  Auto-search  functionality  */

let currentCategory = "all"; // track active category

catBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    catBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat; // save it!
    filterProducts(currentCategory);
  });
});

const searchInput = document.getElementById("searchBar");

searchInput.addEventListener("input", () => {
  let searchValue = searchInput.value.toLowerCase();
  
  let categoryFiltered = currentCategory === "all" ?
    products :
    products.filter(p => p.category === currentCategory);
  
  let filtered = categoryFiltered.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  
  renderProducts(filtered);
  
});

/* Search Button  */

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  searchInput.dispatchEvent(new Event("input"));
});

/* Hiding & Showing the navbar during search */

const navbar = document.querySelector(".navbar");
searchInput.addEventListener("focus", () => {
  navbar.style.transform = "translateY(100%)";
});

searchInput.addEventListener("blur", () => {
  navbar.style.transform = "translateY(0)";
});




/* ===== CART FUNCTIONALITY ===== */
let cartItems = [];
let cartCount = 0;

const cartNum = document.getElementById("cart-num");
const cartNav = document.querySelector(".cart-nav");

function addToCart(product, quantity){
  const existing = cartItems.find(item => item.name === product.name);
  if(existing){
    existing.quantity += quantity;
  } else {
    cartItems.push({...product, quantity});
  }
  cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  cartNum.textContent = cartCount;
  if(cartCount > 0){
    cartNum.classList.add("show-num");
  }
}

function openCartPage(){
  const cartOverlay = document.createElement("div");
  cartOverlay.className = "overlay";
  document.body.style.overflow = "hidden";

  const cartPage = document.createElement("div");
  cartPage.className = "cart-page";
  cartPage.innerHTML = `
    <div class="cart-page-header">
      <button class="close-cart-page">×</button>
      <h2>My Cart 🛒</h2>
    </div>
    <div class="cart-page-items" id="cartPageItems"></div>
    <div class="cart-page-footer">
      <p class="cart-total">Total: <span id="cartTotalPrice">$0.00</span></p>
      <button class="checkout-btn">Checkout</button>
    </div>
  `;

  document.body.appendChild(cartOverlay);
  document.body.appendChild(cartPage);

  renderCartItems();

  const closeCartPage = cartPage.querySelector(".close-cart-page");
  closeCartPage.addEventListener("click", () => {
    cartOverlay.remove();
    cartPage.remove();
    document.body.style.overflow = "";
  });

  cartOverlay.addEventListener("click", () => {
    cartOverlay.remove();
    cartPage.remove();
    document.body.style.overflow = "";
  });
}

function renderCartItems(){
  const cartPageItems = document.getElementById("cartPageItems");
  if(cartItems.length === 0){
    cartPageItems.innerHTML = `<p class="empty-cart">Your cart is empty 🛍️</p>`;
    return;
  }
  cartPageItems.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price} x ${item.quantity}</p>
      </div>
      <p class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</p>
    </div>
  `).join("");

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotalPrice").textContent = `$${total.toFixed(2)}`;
}
cartNav.addEventListener("click", openCartPage);


/* change bg color of nav i click  */
const navBtns = document.querySelectorAll(".navbar button");

navBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    navBtns.forEach(b => b.classList.remove("active-btn"));
    btn.classList.add("active-btn");
  });
});



/* Profile nav functionality  */

const userNav = document.querySelector(".user-nav");

userNav.addEventListener("click", () => {
  const profileOverlay = document.createElement("div");
  profileOverlay.className = "overlay";
  document.body.style.overflow = "hidden";

  const profilePage = document.createElement("div");
  profilePage.className = "cart-page";
  profilePage.innerHTML = `
    <div class="cart-page-header">
      <button class="close-profile">×</button>
      <h2>My Profile 👤</h2>
    </div>
    <div class="profile-content">
      <div class="profile-avatar">👤</div>
      <h3 class="profile-name">John Ehiabhi</h3>
      <p class="profile-email">johnehiabhi@gmail.com</p>
      <div class="profile-stats">
        <div class="stat">
          <p class="stat-num">12</p>
          <p class="stat-label">Orders</p>
        </div>
        <div class="stat">
          <p class="stat-num">5</p>
          <p class="stat-label">Bookmarks</p>
        </div>
        <div class="stat">
          <p class="stat-num">3</p>
          <p class="stat-label">Reviews</p>
        </div>
      </div>
      <div class="profile-menu">
        <div class="profile-item">👤 Edit Profile</div>
        <div class="profile-item">📦 My Orders</div>
        <div class="profile-item">❤️ Wishlist</div>
        <div class="profile-item">🔔 Notifications</div>
        <div class="profile-item">⚙️ Settings</div>
        <div class="profile-item">🚪 Logout</div>
      </div>
    </div>
  `;

  document.body.appendChild(profileOverlay);
  document.body.appendChild(profilePage);

  const closeProfile = profilePage.querySelector(".close-profile");
  closeProfile.addEventListener("click", () => {
    profileOverlay.remove();
    profilePage.remove();
    document.body.style.overflow = "";
  });

  profileOverlay.addEventListener("click", () => {
    profileOverlay.remove();
    profilePage.remove();
    document.body.style.overflow = "";
  });
});


/*  Introductory words  */
const intro = document.querySelector(".intro");
const introMsg = document.getElementById("introMsg");
const readMoreBtn = document.querySelector(".intro #readMoreBtn");
const fullIntroMsg = "Welcome to Solane— where style speaks before you do. \nDiscover curated fashion pieces designed to turn heads and own every room. \n...Shop at your own pace...";
let fullMsg = false;
readMoreBtn.addEventListener("click", event => {
  if(fullMsg === true){
    introMsg.textContent = "Welcome to Solane— where style speaks before you do...";
    readMoreBtn.textContent = "Read More";
    fullMsg = false;
  }
  else{introMsg.textContent= fullIntroMsg;
  readMoreBtn.textContent = "Read Less";
  fullMsg = true;
  };
});

const notice = document.querySelector(".notification");
const noticeBadge = document.querySelector(".notification .badge");

notice.addEventListener("click", event => {
  noticeBadge.remove();
  intro.style.display = "block";
});

const closeIntro = document.querySelector(".close-intro");
closeIntro.addEventListener("click", event => {
  intro.style.display = "none";
});
