let cartCount = 0;
let cartItemsData = [];
const cartLink = document.getElementById('cart-link');
const cartCountSpan = document.getElementById('cart-count');
const cartDropdown = document.querySelector('.cart-dropdown');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('cart-items');
const checkoutButton = document.getElementById('checkout-button');
const clearCartButton = document.getElementById('clear-cart-button');

// Dynamic time greeting
function showGreeting() {
    const hour = new Date().getHours();
    const greetings = ['Good Morning', 'Good Afternoon', 'Good Evening'];
    const greeting = hour < 12 ? greetings[0] : hour < 18 ? greetings[1] : greetings[2];
    const greetEl = document.querySelector('.greeting');
    if (greetEl) greetEl.textContent = greeting + ', Welcome to ZapSoe!';
}
showGreeting();

// Function to load cart from localStorage
function loadCart() {
    const storedCartCount = localStorage.getItem('cartCount');
    const storedCartItems = localStorage.getItem('cartItems');
    cartCount = storedCartCount ? parseInt(storedCartCount) : 0;
    cartItemsData = storedCartItems ? JSON.parse(storedCartItems) : [];
    updateCart();
}

// Function to save cart to localStorage
function saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(cartItemsData));
    localStorage.setItem('cartCount', cartCount);
    localStorage.setItem('lastUpdated', new Date().toLocaleString('en-IN'));
}

// Logout with confirmation
if (document.getElementById('logout-button')) {
    document.getElementById('logout-button').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.clear();
            showNotification('Logged out successfully!');
            setTimeout(() => window.location.href = '../index.html', 1000);
        }
    });
}

// Function to update cart count and display items
function updateCart() {
    cartCountSpan.textContent = cartCount;
    if (cartCount > 0) {
        const total = cartItemsData.reduce((sum, item) => {
            const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
            return sum + price;
        }, 0);
        cartItems.innerHTML = `<strong>${cartCount} item(s)</strong><br>Total: ₹${total.toLocaleString('en-IN')}`;
        checkoutButton.disabled = false;
    } else {
        cartItems.textContent = 'Cart is empty';
        checkoutButton.disabled = true;
    }
}

// Add items to cart with animation
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productCard = button.closest('.product-card') || button.closest('.product-item');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        const productImage = productCard.querySelector('img').src;

        const product = { name: productName, price: productPrice, image: productImage };
        cartItemsData.push(product);
        cartCount++;
        saveCart();
        updateCart();
        
        // Animate button
        button.style.transform = 'scale(0.9)';
        setTimeout(() => button.style.transform = 'scale(1)', 200);
        
        showNotification('✓ Added to cart!');
        launchConfetti();
    });
});

// Handle checkout button
checkoutButton.addEventListener('click', () => {
    if (cartCount > 0) {
        window.location.href = 'checkout.html'; // Redirect to checkout page
    } else {
        alert('Your cart is empty. Please add items first.');
    }
});

// Handle clear cart with confirmation
if (clearCartButton) {
    clearCartButton.addEventListener('click', () => {
        if (cartCount > 0 && confirm('Clear all items from cart?')) {
            cartCount = 0;
            cartItemsData = [];
            saveCart();
            updateCart();
            showNotification('Cart cleared!');
        }
    });
}

// Dropdown hover logic with animation
function toggleDropdown(show) {
    cartDropdown.style.display = show ? 'block' : 'none';
    cartDropdown.style.opacity = show ? '1' : '0';
    cartDropdown.style.transition = 'opacity 0.3s';
}

cartLink.addEventListener('mouseenter', () => toggleDropdown(true));
cartLink.addEventListener('mouseleave', () => toggleDropdown(false));
cartDropdown.addEventListener('mouseenter', () => toggleDropdown(true));
cartDropdown.addEventListener('mouseleave', () => toggleDropdown(false));

// Load initial cart state from localStorage
loadCart();

// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const productName = document.getElementById('productName');
const productDesc = document.getElementById('productDesc');
const productPrice = document.getElementById('productPrice');
const addToCartCarousel = document.getElementById('addToCartCarousel');

function updateCarousel() {
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    const activeSlide = slides[currentSlide];
    if (productName) productName.textContent = activeSlide.dataset.name;
    if (productDesc) productDesc.textContent = activeSlide.dataset.desc;
    if (productPrice) productPrice.textContent = activeSlide.dataset.price;
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarousel();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    });
}

if (addToCartCarousel) {
    addToCartCarousel.addEventListener('click', () => {
        const activeSlide = slides[currentSlide];
        const product = {
            name: activeSlide.dataset.name,
            price: activeSlide.dataset.price,
            image: activeSlide.querySelector('img').src
        };
        cartItemsData.push(product);
        cartCount++;
        saveCart();
        updateCart();
        updateSidebarCart();
        
        addToCartCarousel.style.transform = 'scale(0.9)';
        setTimeout(() => addToCartCarousel.style.transform = 'scale(1)', 200);
        
        showNotification('✓ Added to cart!');
        launchConfetti();
    });
}

// Auto-slide carousel
setInterval(() => {
    if (slides.length > 0) {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    }
}, 5000);

// Sidebar elements
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');
const closeBtn = document.getElementById('close-sidebar');
const cartCountSidebar = document.getElementById('cart-count-sidebar');
const cartItemsSidebar = document.getElementById('cart-items-sidebar');
const checkoutButtonSidebar = document.getElementById('checkout-button-sidebar');
const clearCartButtonSidebar = document.getElementById('clear-cart-button-sidebar');
const logoutButtonSidebar = document.getElementById('logout-button-sidebar');

// Sidebar toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        sidebar.classList.add('open');
        overlay.style.display = 'block';
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
    });
}

if (overlay) {
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
    });
}

// Update sidebar cart
function updateSidebarCart() {
    if (cartCountSidebar) cartCountSidebar.textContent = cartCount;
    if (cartItemsSidebar) {
        if (cartCount > 0) {
            cartItemsSidebar.textContent = `You have ${cartCount} item(s) in cart`;
        } else {
            cartItemsSidebar.textContent = 'Cart is empty';
        }
    }
}

// Sidebar cart actions
if (checkoutButtonSidebar) {
    checkoutButtonSidebar.addEventListener('click', () => {
        if (cartCount > 0) {
            window.location.href = 'checkout.html';
        } else {
            alert('Your cart is empty. Please add items first.');
        }
    });
}

if (clearCartButtonSidebar) {
    clearCartButtonSidebar.addEventListener('click', () => {
        cartCount = 0;
        cartItemsData = [];
        saveCart();
        updateCart();
        updateSidebarCart();
    });
}

if (logoutButtonSidebar) {
    logoutButtonSidebar.addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.clear();
            showNotification('Logged out successfully!');
            setTimeout(() => window.location.href = '../index.html', 1000);
        }
    });
}

// Initial sidebar cart update
updateSidebarCart();

// Scroll-triggered animations using IntersectionObserver
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Trigger a bit before fully in view
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
const animateElements = document.querySelectorAll('header, .advertisement-banner, .product-section, .bestseller-section, .brand-section, .hero, .customer-reviews, footer');
animateElements.forEach(el => observer.observe(el));

// Typing effect with Indian names
const text = "Premium Shoes for Every Indian";
let index = 0;
const h1 = document.querySelector('.typing');
if (h1) {
    h1.textContent = '';
    function typeWriter() {
        if (index < text.length) {
            h1.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 80);
        } else {
            setTimeout(() => {
                h1.textContent = '';
                index = 0;
                typeWriter();
            }, 3000);
        }
    }
    typeWriter();
}

// Sticky navbar shrink
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('shrink');
    } else {
        header.classList.remove('shrink');
    }
});

// Ripple effect for buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add("ripple");
    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) {
        ripple.remove();
    }
    button.appendChild(circle);
}

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Notification popup
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Enhanced confetti
function launchConfetti() {
    const colors = ['#00d4ff', '#ff00ea', '#00ff88', '#ffea00'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 1 + 's';
        confetti.style.width = confetti.style.height = (Math.random() * 10 + 5) + 'px';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}
