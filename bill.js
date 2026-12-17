// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
const invalidNumber = Number("ten");

// Number("ten") აბრუნებს NaN-ს, რადგან "ten" რიცხვად გარდაქმნა შეუძლებელია.
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count is even:", isEven);
console.log("Can pay:", canPay);
console.log('Number("ten"):', invalidNumber);