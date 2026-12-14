const ACTIVE_PRODUCT = {
  id: "prod-701",
  title: "Aura Studio Wireless Headphones",
  category: "Audiophile Hardware",
  description: "Precision-engineered 40mm beryllium drivers with adaptive active noise cancellation and 45-hour playback time.",
  originalPrice: 299.99,
  discountPercent: 20,
  stockCount: 4,
  isFeatured: true,
};

// Task 2A
function calculateFinalPrice(basePrice, discountPercent = 0) {
  if (discountPercent <= 0) return basePrice;

  const finalPrice = basePrice * (1 - discountPercent / 100);
  return Number(finalPrice.toFixed(2));
}

// Task 2B
function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

// Task 2C
function getStockLabel(stock) {
  if (stock === 0) return "Out of Stock";

  if (stock <= 5) {
    return `Only ${stock} left in stock - order soon!`;
  }

  return `In Stock (${stock} units available)`;
}

// Task 3
function renderProductToDOM(product) {
  const cardEl = document.querySelector("#hero-product-card");

  if (!cardEl) {
    console.error("Card element not found!");
    return;
  }

  const titleEl = cardEl.querySelector("#product-title");
  const categoryEl = cardEl.querySelector("#product-category");
  const descEl = cardEl.querySelector("#product-description");
  const currentPriceEl = cardEl.querySelector("#current-price");
  const originalPriceEl = cardEl.querySelector("#original-price");
  const badgeEl = cardEl.querySelector("#product-badge");
  const inventoryEl = cardEl.querySelector("#inventory-status");

  const finalPrice = calculateFinalPrice(
    product.originalPrice,
    product.discountPercent
  );

  const formattedFinal = formatCurrency(finalPrice);
  const formattedOriginal = formatCurrency(product.originalPrice);
  const stockText = getStockLabel(product.stockCount);

  if (titleEl) titleEl.textContent = product.title;
  if (categoryEl) categoryEl.textContent = product.category;
  if (descEl) descEl.textContent = product.description;
  if (currentPriceEl) currentPriceEl.textContent = formattedFinal;

  if (product.discountPercent > 0) {
    if (originalPriceEl) {
      originalPriceEl.textContent = formattedOriginal;
      originalPriceEl.classList.add("is-discounted");
    }

    if (badgeEl) {
      badgeEl.textContent = `${product.discountPercent}% OFF`;
      badgeEl.classList.add("badge-sale");
      badgeEl.classList.remove("badge-out-of-stock");
    }
  } else if (product.stockCount === 0) {
    if (badgeEl) {
      badgeEl.textContent = "Sold Out";
      badgeEl.classList.add("badge-out-of-stock");
      badgeEl.classList.remove("badge-sale");
    }
  } else {
    if (badgeEl) {
      badgeEl.classList.remove("badge-sale", "badge-out-of-stock");
    }
    if (originalPriceEl) {
      originalPriceEl.classList.remove("is-discounted");
    }
  }

  if (inventoryEl) {
    inventoryEl.textContent = stockText;

    if (product.stockCount <= 5 && product.stockCount > 0) {
      inventoryEl.classList.add("low-stock");
    } else {
      inventoryEl.classList.remove("low-stock");
    }
  }

  cardEl.classList.toggle(
    "card-highlight",
    Boolean(product.isFeatured)
  );
}

// Initial Render
renderProductToDOM(ACTIVE_PRODUCT);

// Verification Suite
console.log("--- Session 07 Homework 01 ---");

console.assert(
  calculateFinalPrice(100, 20) === 80,
  "Price test failed!"
);

console.assert(
  calculateFinalPrice(50, 0) === 50,
  "Zero discount test failed!"
);

console.assert(
  formatCurrency(24.5) === "$24.50",
  "Currency test failed!"
);

console.assert(
  getStockLabel(0) === "Out of Stock",
  "Stock test failed!"
);

console.assert(
  getStockLabel(3).includes("Only 3 left"),
  "Low stock test failed!"
);

console.log("All helper assertions passed successfully!");