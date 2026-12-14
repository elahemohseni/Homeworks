const MASTER_CATALOG = [
  { id: 101, name: "Studio Headphones", price: 250 },
  { id: 103, name: "USB-C Charging Hub", price: 50 }
];

const cart = [];

for (const product of MASTER_CATALOG) {
  if (product.id === 101) {
    cart.push({ ...product, quantity: 2 });
  } else if (product.id === 103) {
    cart.push({ ...product, quantity: 1 });
  }
}

let subtotal = 0;

for (const item of cart) {
  subtotal += item.price * item.quantity;
}

const couponCode = "SAVE10";
const isVipMember = true;

let discountAmount = 0;

if (couponCode === "SAVE10") {
  discountAmount = subtotal * 0.10;
} else if (couponCode === "VIP20" && isVipMember) {
  discountAmount = subtotal * 0.20;
} else {
  discountAmount = 0;
}

const shippingFee = isVipMember ? 0 : 15;

const finalTotal = subtotal - discountAmount + shippingFee;

console.log("========== ORDER RECEIPT ==========");

for (const item of cart) {
  console.log(
    item.name +
    " | Quantity: " + item.quantity +
    " | Price: $" + item.price * item.quantity
  );
}

console.log("-----------------------------------");
console.log("Subtotal: $" + subtotal);
console.log("Discount: -$" + discountAmount);
console.log("Shipping: $" + shippingFee);
console.log("Final Total: $" + finalTotal);
console.log("===================================");


const originalPrice = MASTER_CATALOG[0].price;

cart[0].price = 1;
const test1 = MASTER_CATALOG[0].price === originalPrice;
cart[0].price = originalPrice;

const test2 = subtotal === 550;

const test3 =
  discountAmount === 55 &&
  shippingFee === 0 &&
  finalTotal === 495;

console.log("");
console.log("========== VERIFICATION ==========");
console.log("Test 1 - Catalog remains unchanged:", test1 ? "PASS" : "FAIL");
console.log("Test 2 - Subtotal is 550:", test2 ? "PASS" : "FAIL");
console.log("Test 3 - Discount/shipping/total:", test3 ? "PASS" : "FAIL");
console.log("==================================");