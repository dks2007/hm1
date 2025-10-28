// const age = 24;
// const mesage = "Dima " + age + " years old"
// console.log(mesage);

// const userName = "Dima";
// const roomNumber = 23;
// const message = `Your room number is ${roomNumber}, Welcome ${userName}!`;
// console.log(message);

// const text = "Hello world";
// console.log(text.length);

// const username = "Poly";
// const message = `Username ${username} is ${username.length} characters long`;
// console.log(message);

// const product = "Samsung";
// console.log(product[0]);
// console.log(product[5]);

// const brand = "Popapisakaka";
// const brandLastChar = brand.length - 1;
// console.log(brand[brandLastChar]);

// const message = "Welcome to Bahamas";
// console.log(message[message.length - 1]);

// const courseTopic = "JavaScript essentials";

// const courseTopicLength = courseTopic.length;


// const firstElement = courseTopic[0];


// const lastElement = courseTopic[courseTopicLength - 1];

// console.log(courseTopicLength);
// console.log(firstElement);
// console.log(lastElement);

// let productName = "Droid";
// console.log(productName);

// productName = "DrOid";
// console.log(productName);

// function makeTransaction (quantity, pricePerDroid) {
//     const totalPrice = quantity * pricePerDroid;
//     const message = `You ordered ${quantity} droids worth ${totalPrice} credits!`;
//     return message;
// }

// console.log(makeTransaction(5, 3000)); // "You ordered 5 droids worth 15000 credits!"
// console.log(makeTransaction(3, 1000)); // "You ordered 3 droids worth 3000 credits!"
// console.log(makeTransaction(10, 500)); // "You ordered 10 droids worth 5000 credits!"

// const correctPassword = "jqueryismyjam";
// const userPassword = "mangodab3st";
// const isValid = userPassword === correctPassword;
// console.log(isValid);

// const value = "24.5px";
// const numerical = parseFloat(value);
// console.log(numerical);

// console.log(Math.PI); // 3.141592653589793

// console.log(Math.floor(1.3)); // 1
// console.log(Math.floor(1.7)); // 1
// console.log(Math.ceil(1.3)); // 2
// console.log(Math.ceil(1.7)); // 2
// console.log(Math.round(1.3)); // 1
// console.log(Math.round(1.7)); // 2
// console.log(Math.max(20, 10, 50, 40)); // 50
// console.log(Math.min(20, 10, 50, 40)); // 10
// console.log(Math.random()); // випадкове число між 0 і 1, наприклад 0.2 ... 0.9166353649342294
// console.log((0.3 + 0.4).toFixed(1));

// function add(a,b,c) {
//   const result = a+b+c;
//   console.log(`Addition result equals ${result}`);
// }

// add(15, 27, 10);
// add(10, 20, 30);
// add(5, 10, 15);
// function multiply(x, y, z) {
// 	const product = x * y * z;
//   // Повертаємо результат виразу множення
//   return product;
// }

// // Результат роботи функції можна зберегти у змінну
// const result = multiply(2, 3, 5);
// console.log(result); // 30

// function makeMessage (name, price) {
//   const messages = `You picked ${name}, price per item is ${price} credits`;
//   return messages;
// };
// console.log(makeMessage('Engine',4070));
// console.log(makeMessage('Radar',6150));
// console.log(makeMessage('Scaner',3500));
// console.log(makeMessage('Rector',8000));

// function calculateTotalPrice(orderedQuantity,pricePerItem) {
//   const sum = orderedQuantity * pricePerItem;
//   return sum;
// }

// console.log(calculateTotalPrice(5,100));
// console.log(calculateTotalPrice(8,40));
// console.log(calculateTotalPrice(3,400));
// console.log(calculateTotalPrice(1,3500));
// console.log(calculateTotalPrice(1,70));

// let price = 0;
// const subscription = "pro";

// if (subscription === "pro") {
//   price = 100;
// }

// console.log(price);

// function checkStorage(subscription) {
//   let price = 0;
  
//   if (subscription === "pro") {
//     price = 100;
//   }
//   return price;
// }

// console.log(checkStorage("pro")); // 100
// console.log(checkStorage("free")); // 0

// function checkAge(age) {
//   if (age>= 18) {
//     return "You are an adult";
//   }
// }
// console.log(checkAge(20));
// console.log(checkAge(17));
// console.log(checkAge(10));
// console.log(checkAge(30));

// function checkStorage(available, ordered) {
//   if (available >= ordered) {
//     return "Order is processed, our manager will contact you";
//   }
//   return "Not enough goods in stock!";
// }

// console.log(checkStorage(100,50));
// console.log(checkStorage(100,130));
// console.log(checkStorage(200,20));
// console.log(checkStorage(200,180));

// Доповни функцію checkStorage таким чином, щоб вона виконувала такі умови:
// function checkStorage(available, ordered) {
//   if (ordered === 0) {
//     return "There are no products in the order!";
//   }else if (available < ordered) {
//     return "Your order is too large, there are not enough items in stock!";
//   }else {
//     return "The order is accepted, our manager will contact you";
//   }
// }
// console.log(checkStorage(100,50));
// console.log(checkStorage(100,130));
// console.log(checkStorage(70,0));
// console.log(checkStorage(200,20));
// console.log(checkStorage(200,250));
// console.log(checkStorage(150,0));
// console.log(checkStorage(80,80));


// Тернарний оператор
// const age = 17;
// const canAccess = age >= 18 ? "You are an adult" : "You are a minor";
// console.log(canAccess);

function checkPassword(password) {
  const correctPassword = "jqueryismyjam";
  return password === correctPassword ? "Access is allowed" : "Access denied, wrong password!";
}
console.log(checkPassword("mangodab3st"));
console.log(checkPassword("jqueryismyjam"));