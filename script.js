// DOM Elements
const topImg = document.getElementById('top-Img');
const thumbnails = document.querySelectorAll('.thumbnail');
const quantityDisplay = document.getElementById('numbers');
const addBtn = document.getElementById('add');
const subBtn = document.getElementById('sub');
const addToBagBtn = document.getElementById('addToBag');
const menuBtn = document.getElementById('menu-open-button');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenuBtn = document.querySelector('.close-menu');
const cartNotification = document.getElementById('cartNotification');

// Initialize quantity from localStorage or default to 0
let orderQuantity = parseInt(localStorage.getItem('quantity')) || 0;
quantityDisplay.textContent = orderQuantity;

// Image Thumbnail Selection
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function () {
        // Remove active class from all thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));

        // Add active class to clicked thumbnail
        this.classList.add('active');

        // Change main image with fade effect
        topImg.style.opacity = '0';
        setTimeout(() => {
            topImg.src = this.src;
            topImg.style.opacity = '1';
        }, 150);
    });
});

// Quantity Management
addBtn.addEventListener('click', () => {
    if (orderQuantity < 5) {
        orderQuantity++;
        updateQuantity();
    } else {
        showAlert('Maximum 5 items per order');
    }
});

subBtn.addEventListener('click', () => {
    if (orderQuantity > 0) {
        orderQuantity--;
        updateQuantity();
    }
});

function updateQuantity() {
    quantityDisplay.textContent = orderQuantity;
    localStorage.setItem('quantity', orderQuantity.toString());
}

// Add to Bag Functionality
addToBagBtn.addEventListener('click', () => {
    if (orderQuantity === 0) {
        showAlert('Please select at least 1 item');
        return;
    }

    // Get current cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Add item to cart
    const item = {
        id: Date.now(),
        name: 'Elegant Luxury Watch',
        price: 499.99,
        quantity: orderQuantity,
        image: topImg.src,
        addedAt: new Date().toISOString()
    };

    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Show success notification
    showCartNotification();

    // Reset quantity
    orderQuantity = 0;
    updateQuantity();

    // Log to console for debugging
    console.log('Item added to cart:', item);
    console.log('Current cart:', cart);
});

// Mobile Menu Toggle
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Cart Notification
function showCartNotification() {
    cartNotification.classList.add('show');
    setTimeout(() => {
        cartNotification.classList.remove('show');
    }, 3000);
}

// Alert Function
function showAlert(message) {
    alert(message); // You can replace this with a custom modal
}

// Keyboard Accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set first thumbnail as active
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }

    // Update cart count in header if needed
    updateCartCount();
});

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    // You can add a cart counter to your header here
    console.log('Total items in cart:', totalItems);
}

// Search functionality
const searchBar = document.querySelector('.search-bar');
const searchLogo = document.querySelector('.search-logo');

searchLogo.addEventListener('click', () => {
    if (searchBar.value.trim()) {
        performSearch(searchBar.value);
    }
});

searchBar.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && searchBar.value.trim()) {
        performSearch(searchBar.value);
    }
});

function performSearch(query) {
    alert(`Searching for: ${query}`);
}