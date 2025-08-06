
const products = [
    { id: 1, name: "Tie-Dye Lounge Set", price: 50.00, image: "./assets/1.jpg" },
    { id: 2, name: "Sunburst Tracksuit", price: 50.00, image: "./assets/2.jpg" },
    { id: 3, name: "Retro Red Streetwear", price: 50.00, image: "./assets/3.jpg" },
    { id: 4, name: "Urban Sportswear Combo", price: 50.00, image: "./assets/4.jpg" },
    { id: 5, name: "Oversized Knit & Coat", price: 50.00, image: "./assets/5.jpg" },
    { id: 6, name: "Chic Monochrome Blazer", price: 50.00, image: "./assets/6.jpg" }
];

let selectedProducts = [];
const MINIMUM_BUNDLE_SIZE = 3;
const DISCOUNT_PERCENTAGE = 0.30;


const addToCartBtn = document.getElementById('addToCartBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const selectedProductsContainer = document.getElementById('selectedProducts');
const discountRow = document.getElementById('discountRow');
const discountAmount = document.getElementById('discountAmount');
const subtotalAmount = document.getElementById('subtotalAmount');


function init() {

    document.querySelectorAll('.add-to-bundle-btn').forEach(button => {
        button.addEventListener('click', handleAddToBundle);
    });

    addToCartBtn.addEventListener('click', handleAddToCart);


    updateUI();
}


function handleAddToBundle(event) {
    const button = event.currentTarget;
    const productId = parseInt(button.dataset.productId);
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingIndex = selectedProducts.findIndex(p => p.id === productId);

    if (existingIndex > -1) {
  
        selectedProducts.splice(existingIndex, 1);
        button.classList.remove('added');
        button.querySelector('.btn-text').textContent = 'Add to Bundle';
        button.querySelector('.btn-icon').textContent = '+';
    } else {
      
        selectedProducts.push({ ...product, quantity: 1 });
        button.classList.add('added');
        button.querySelector('.btn-text').textContent = 'Added to Bundle';
        button.querySelector('.btn-icon').textContent = '✓';
    }

    updateUI();
}

function handleQuantityChange(productId, change) {
    const productIndex = selectedProducts.findIndex(p => p.id === productId);
    if (productIndex === -1) return;

    const newQuantity = selectedProducts[productIndex].quantity + change;
    
    if (newQuantity <= 0) {
        
        handleRemoveProduct(productId);
    } else {
        selectedProducts[productIndex].quantity = newQuantity;
        updateUI();
    }
}


function handleRemoveProduct(productId) {
    selectedProducts = selectedProducts.filter(p => p.id !== productId);
    
   
    const button = document.querySelector(`[data-product-id="${productId}"]`);
    if (button) {
        button.classList.remove('added');
        button.querySelector('.btn-text').textContent = 'Add to Bundle';
        button.querySelector('.btn-icon').textContent = '+';
    }
    
    updateUI();
}

function updateUI() {
    updateProgressBar();
    updateSelectedProducts();
    updatePricing();
    updateAddToCartButton();
}

function updateProgressBar() {
    const totalItems = selectedProducts.reduce((sum, product) => sum + product.quantity, 0);
    const progress = Math.min((totalItems / MINIMUM_BUNDLE_SIZE) * 100, 100);
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${totalItems}/${MINIMUM_BUNDLE_SIZE} added`;
}


function updateSelectedProducts() {
    selectedProductsContainer.innerHTML = '';

    selectedProducts.forEach(product => {
        const productElement = createSelectedProductElement(product);
        selectedProductsContainer.appendChild(productElement);
    });
}


function createSelectedProductElement(product) {
    const div = document.createElement('div');
    div.className = 'selected-product';
    div.innerHTML = `
        <div class="selected-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="selected-product-info">
            <div class="selected-product-name">${product.name}</div>
            <div class="selected-product-price">$${product.price.toFixed(2)}</div>
        </div>
        <div class="quantity-controls">
            <button class="quantity-btn" onclick="handleQuantityChange(${product.id}, -1)">−</button>
            <span class="quantity-display">${product.quantity}</span>
            <button class="quantity-btn" onclick="handleQuantityChange(${product.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="handleRemoveProduct(${product.id})">🗑</button>
    `;
    return div;
}


function updatePricing() {
    const totalItems = selectedProducts.reduce((sum, product) => sum + product.quantity, 0);
    const subtotal = selectedProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    
    const hasDiscount = totalItems >= MINIMUM_BUNDLE_SIZE;
    const discount = hasDiscount ? subtotal * DISCOUNT_PERCENTAGE : 0;
    const finalTotal = subtotal - discount;


    if (hasDiscount) {
        discountRow.style.display = 'flex';
        discountAmount.textContent = `- $${discount.toFixed(2)} (30%)`;
    } else {
        discountRow.style.display = 'none';
    }

    
    subtotalAmount.textContent = `$${finalTotal.toFixed(2)}`;
}


function updateAddToCartButton() {
    const totalItems = selectedProducts.reduce((sum, product) => sum + product.quantity, 0);
    const canAddToCart = totalItems >= MINIMUM_BUNDLE_SIZE;

    addToCartBtn.disabled = !canAddToCart;
    
    if (canAddToCart) {
        addToCartBtn.style.background = '#28a745';
        addToCartBtn.style.cursor = 'pointer';
    } else {
        addToCartBtn.style.background = '#6c757d';
        addToCartBtn.style.cursor = 'not-allowed';
    }
}


function handleAddToCart() {
    const totalItems = selectedProducts.reduce((sum, product) => sum + product.quantity, 0);
    
    if (totalItems < MINIMUM_BUNDLE_SIZE) {
        alert(`Please add at least ${MINIMUM_BUNDLE_SIZE} items to your bundle.`);
        return;
    }

 
    console.log('Bundle added to cart:', {
        products: selectedProducts,
        totalItems: totalItems,
        subtotal: selectedProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0),
        discount: selectedProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0) * DISCOUNT_PERCENTAGE,
        finalTotal: selectedProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0) * (1 - DISCOUNT_PERCENTAGE)
    });

   
    alert('Bundle successfully added to cart! 🎉');
    

}


function resetBundle() {
    selectedProducts = [];

    document.querySelectorAll('.add-to-bundle-btn').forEach(button => {
        button.classList.remove('added');
        button.querySelector('.btn-text').textContent = 'Add to Bundle';
        button.querySelector('.btn-icon').textContent = '+';
    });
    
    updateUI();
}


window.handleQuantityChange = handleQuantityChange;
window.handleRemoveProduct = handleRemoveProduct;

document.addEventListener('DOMContentLoaded', init);
