// delivery.js - Calculates the delivery fee based on order total,
// delivery distance, and membership status.
// Rules: Delivery is free for members or orders of 50 or more.
// Otherwise, delivery costs 3 plus 0.5 for each kilometer.


// data

//const orderTotal = 48;
//const distanceKm = 6;
//const isMember = false;

//test 1 - Member
//const orderTotal = 30;
//const distanceKm = 5;
//const isMember = true;

// test 2 - Large order
//const orderTotal = 70;
//const distanceKm = 8;
//const isMember = false;

//test 3 - Small order, long distance
const orderTotal = 42;
const distanceKm = 10;
const isMember = false;


// calculation

let deliveryFee = 3 + (0.5 * distanceKm);


// decision
let isFreedelivery = false;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    isFreedelivery = true;
} else {
    deliveryFee = 3 + (0.5 * distanceKm);
}

// result
if (isFreedelivery) {
    console.log ( `Your order total is ${orderTotal}. Delivery is FREE!`);
} else {
    console.log (`Your order total is ${orderTotal}, Delivery fee is ${deliveryFee}. Total payment is ${orderTotal+deliveryFee}.`);
 }
