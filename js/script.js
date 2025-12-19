// // ========================================
// // Task: Simple variable and string concatenation
// // ========================================
// const age = 24;
// const mesage = "Dima " + age + " years old"
// console.log(mesage);

// // ========================================
// // Task: Template literals and interpolation
// // ========================================
// const userName = "Dima";
// const roomNumber = 23;
// const message = `Your room number is ${roomNumber}, Welcome ${userName}!`;
// console.log(message);

// // ========================================
// // Task: String length and basic string API
// // ========================================
// const text = "Hello world";
// console.log(text.length);

// // ========================================
// // Task: Using string properties in template literals
// // ========================================
// const username = "Poly";
// const message = `Username ${username} is ${username.length} characters long`;
// console.log(message);

// // ========================================
// // Task: Accessing characters by index
// // ========================================
// const product = "Samsung";
// console.log(product[0]);
// console.log(product[5]);

// // ========================================
// // Task: Getting last character of a string
// // ========================================
// const brand = "Popapisakaka";
// const brandLastChar = brand.length - 1;
// console.log(brand[brandLastChar]);

// // ========================================
// // Task: Read last character of a message string
// // ========================================
// const message = "Welcome to Bahamas";
// console.log(message[message.length - 1]);

// // ========================================
// // Task: Working with string indices and length
// // ========================================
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

// function checkPassword(password) {
//   const correctPassword = "jqueryismyjam";
//   return password === correctPassword ? "Access is allowed" : "Access denied, wrong password!";
// }
// console.log(checkPassword("mangodab3st"));
// console.log(checkPassword("jqueryismyjam"));

// function getSubscriptionPrice(type) {

//   switch (type) {

//     case "starter":
//       return 0;
//     case "professional":
//       return 20;
//       case "organization":
//       return 50;
//     default:
//       return ;
//   }
  
// }
// console.log(getSubscriptionPrice("professional"));
// console.log(getSubscriptionPrice("organization"));
// console.log(getSubscriptionPrice("starter"));
// console.log(getSubscriptionPrice("random"));
// console.log(getSubscriptionPrice("premium"));

// function isNumberInRange(start, end, number) {
//   if (number >= start && number <= end) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(isNumberInRange(10, 30, 15)); // true
// console.log(isNumberInRange(10, 30, 5)); // false
// console.log(isNumberInRange(20, 50, 24)); // true
// console.log(isNumberInRange(20, 50, 76)); // false

// function checkAccess(subType) {
//   const pro = subType === "pro";
//   const vip = subType === "vip";

//   if (pro || vip) {
//     return "Access granted";
//   } else {
//     return "Access denied, upgrade your subscription";
//   }
// }
// console.log(checkAccess("pro"));
// console.log(checkAccess("vip"));
// console.log(checkAccess("starter"));
// console.log(checkAccess("free"));

// const isOnline = true;
// const isBlocked = false;
// const canChat = !isOnline && isBlocked; 
// // true && !false -> true && true -> true

// if(canChat) {
// 	console.log("Can type in chat!")
// } else {
// 	console.log("Blocked from typing in chat!")
// }

// function canUserChat(isOnline, isBlocked) {
//   const canChat = isOnline && !isBlocked;

//   if (canChat) {
//     return "Can type in chat!";
//   } else {
//     return "Blocked from typing in chat!";
//   }
// }

// console.log(canUserChat(true, false));  // "Can type in chat!"
// console.log(canUserChat(true, true));   // "Blocked from typing in chat!"
// console.log(canUserChat(false, false)); // "Blocked from typing in chat!"
// console.log(canUserChat(false, true));  // "Blocked from typing in chat!"

// function toggleModalVisibility(isVisible) {
//   return !isVisible;
// }
// console.log(toggleModalVisibility(true));  // "Modal is hidden"
// console.log(toggleModalVisibility(false)); // "Modal is hidden"

// const message = "Hello world";
// console.log(message.slice(2,9)); // "llo wor"
// console.log(message.slice(0,5)); // "Hello"

// const text = "Hello world";
// console.log(text.length); // 11"

// function getSubstring(string, length) {
//  const substring = string.slice(0, length);
//  return substring;
// }
// console.log(getSubstring("Hello world", 5)); // "Hello"

// const message = "Welcome to Bahamas!";
// console.log(message.toLowerCase()); // "welcome to bahamas!"
// console.log(message.toUpperCase()); // "WELCOME TO BAHAMAS!"

// const brandName = 'samsung';
// const userInput = 'saMsUng';
// const lowercaseInput = userInput.toLowerCase();

// console.log(brandName); // 'samsung'
// console.log(userInput); // 'saMsUng'
// console.log(userInput === brandName); // false
// console.log(lowercaseInput); // 'samsung'
// console.log(lowercaseInput === brandName); // true


// const product = "MaNgO";
// const fruit = "mango";
// const productlowercase = product.toLowerCase();

// console.log(productlowercase === fruit); // true 
// console.log(product === fruit); // false

// function normalizeInput(input, to) {
//   if (to === "upper") {
//     return input.toUpperCase();
//   } else if (to === "lower") {
//     return input.toLowerCase();
//   }
// }
// console.log(normalizeInput("Hello", "upper")); // "HELLO"
// console.log(normalizeInput("Hello", "lower")); // "hello"

// const username = 'Jacob Mercer';

// console.log(username.includes('Jacob')); // true
// console.log(username.includes('John')); // false
// console.log(username.includes('Mercer')); // true
// console.log(username.includes('Doe')); // false

// const username = 'polina123';

// function checkForName(fullName, firstName) {
//   const normalizedFullName = fullName.toLowerCase();
//   const normalizedFirstName = firstName.toLowerCase();

//     return normalizedFullName.includes(normalizedFirstName);
// }
// console.log(checkForName("Jason Neis", "Jason"));
// console.log(checkForName("Jason Neis", "jAsOn"));
// console.log(checkForName("Jason Neis", "Jacob"));
// console.log(checkForName("Caty Stars", "Caty"));
// console.log(checkForName("Caty Stars", "cAtY"));
// console.log(checkForName("Caty Stars", "Andromeda"));
// function calculateTotalPrice(items) {
// 	let total = 0;

// 	for (const number of items) {
// 		total += number;
// 	}

// 	return total;

// }
// console.log(calculateTotalPrice([12, 85, 37, 4])); // 138
// console.log(calculateTotalPrice([164, 48, 291])); // 503
// console.log(calculateTotalPrice([412, 371, 94, 63, 176])); // 1116

// function checkFileExtension(fileName, ext) {
//   if (fileName.endsWith(ext)) {
// 	return "File extension matches";
//   } else {
// 	return "File extension does not match";
//   }
// }
// console.log(checkFileExtension("styles.css", ".css"));
// console.log(checkFileExtension("styles.css", ".js"));
// console.log(checkFileExtension("app.js", ".html"));
// console.log(checkFileExtension("app.js", ".html"));
// console.log(checkFileExtension("index.html", ".html"));
// console.log(checkFileExtension("index.html", ".css"));
// console.log(checkFileExtension("index.html", ".js"));

// const messages = "Hello world";
// const index = messages.indexOf("w");
// console.log(index); // 9

// function getFileName(file) {
//   const dotIndex = file.indexOf(".");

// if (dotIndex === -1) {
//   return file;
// }
// return file.slice(0, dotIndex);
// }
// console.log(getFileName("styles.css"));
// console.log(getFileName("app.js"));
// console.log(getFileName("app"));
// console.log(getFileName("index.js"));
// console.log(getFileName("index.html"));
// console.log(getFileName("index.css"));
// console.log(getFileName("index"));

// function createFileName(name, ext) {
//     const trimName = name.trim();
//     return `${trimName}.${ext}`;
// }
// console.log(createFileName("  my file  ", "txt")); // "my file.txt"
// console.log(createFileName("  data  ", "csv")); // "data.csv"
// console.log(createFileName("  image  ", "png")); // "image.png" 

// let a = 0;

// while(a <= 50) {
//   console.log(`a": ${a}`);
//   a += 1;
// }

// let client = 10;
// const maxClient = 56;

// while (client <= maxClient) {
//   console.log(`Client number ${client}`);
//   client += 1;
// }

// function hotelsInCity (clientCount, maxClients) {
//   let counter = clientCount;

//   while (counter <= maxClients) {
//     console.log(`Client number ${counter}`);
//     counter += 1;
//   }
// }
// hotelsInCity(10, 56);

// function printNumbers (number) {
//   let b = 0;
//   let total = 0;

//   while (b <= number) {
//     total += b;
//     b += 1;
//   }
//       return total;
// }
// console.log(printNumbers(5)); // 15

// function sum (number) {
//   let b = 0;
//   let total = 0;

//   while (b < number) {
//     total += b;
//     b += 1;
//   }
//   return total;
// }
// console.log(sum(3)); // 3
// console.log(sum(8)); // 28
// console.log(sum(15)); // 105
// console.log(sum(24)); // 276

// function calculateTotal(number) {
//   let b = 0;
//   let total = 0;
//   while (b < number) {
//     total += b;
//     b += 1;
//   }
//   return total;
// }
// console.log(calculateTotal(1));
// console.log(calculateTotal(3));
// console.log(calculateTotal(0));
// console.log(calculateTotal(18));
// console.log(calculateTotal(24));
// console.log(calculateTotal());

// function sum(num) {
//   let total = 0;
//   for(let i = 0; i < num; i += 1) {
//     total += i;
//   }
//   return total;
// }
// console.log(sum(3)); // 3
// console.log(sum(8)); // 28
// console.log(sum(15)); // 105
// console.log(sum(24)); // 276

// function calculateTotal(number) {
//   let total = 0;
//   for(let i = 0; i <= number; i += 1) {
//     total += i;
//   }
//   return total;
// }
// console.log(calculateTotal(1)); // 1
// console.log(calculateTotal(3)); // 6
// console.log(calculateTotal(0)); // 105
// console.log(calculateTotal(18)); // 171
// console.log(calculateTotal(24)); // 300
// console.log(calculateTotal()); // 0

// let a = 0;

// do {
//   console.log(`a: ${a}`);
//   a += 1;
// } while (a <= 100);


// function calculateTotal(number) {
//   let total = 0;
//   for (let i = 0; i <= number; i += 2) { //!SECTION increment by 2
//     total += i;
//   }
//   return total;
// }
// console.log(calculateTotal(5)); // = 6 (0 + 2 + 4)
// console.log(calculateTotal(8)); // = 20 (0 + 2 + 4 + 6 + 8)
// console.log(calculateTotal(10)); // = 30 (0 + 2 + 4 + 6 + 8 + 10)
// console.log(calculateTotal(18)); // = 90 (0 + 2 + 4 + ... + 18)
// console.log(calculateTotal(24)); // = 156 (0 + 2 + 4 + ... + 24)
// console.log(calculateTotal()); // = 0 (no even numbers to add)

// for (let i = 50; i >= 0; i -= 1) { //!SECTION decrement
//   console.log(i);
// }

// function calculateEvenTotal(number) {
//   let total = 0;
//   for (let i = 0; i <= number; i += 2) {
//     total += i;
//   }
//   return total;
// }
// console.log(calculateEvenTotal(1)); // 6
// console.log(calculateEvenTotal(18)); // 20

// for (let i = 0; i < 10; i+=1) {
//   console.log(i);

//   if (i === 9) {
//     console.log('Met the number 5, interrupt the execution of the cycle');
//     break;
//   }
// }

// console.log('Log after cycle');

// const start = 16;
// const end = 29;
// let number;
// for (let i = start; i < end; i++) {
//  if (i % 5 === 0) {
//    number = i;
//    break;
//  } 
// }
// console.log(number); //  

// function findNumber(start, end, divisor) {
//   for (let i = start; i <= end; i++) {
//         if (i % divisor === 0) {
//     return i;
//   }
//     }
// }
// console.log(findNumber(2,6,5));
// console.log(findNumber(8,17,3));
// console.log(findNumber(6,9,4));
// console.log(findNumber(16,35,7));
// console.log(findNumber());

// function includes(array, value) {
//   for (let i = 0; i < array.length; i += 1) { //!SECTION перебирає елементи масиву, length - довжина масиву, вона автоматично підставляється
//     if (array[i] === value) {
//       return true;
//     }//!SECTION цей весь код перевіряє чи є елемент в масиві
//   }
//   return false;
// }
// console.log(includes([1, 2, 3, 4, 5], 3)); // true
// console.log(includes([1, 2, 3, 4, 5], 17)); // false
// console.log(includes(["apple", "banana", "orange"], "banana")); // true
// console.log(includes(["apple", "banana", "orange"], "kiwi")); // false
// console.log(includes(["cat", "dog", "bat"], "bat")); // true
// console.log(includes(["cat", "dog", "bat"], "rat")); // false

//     const uses = ["apple", "banana", "orange", "apple", "kiwi", "banana",["grape"]];
//     console.log(uses.indexOf("banana")); // 1
//     console.log(uses.lastIndexOf("banana")); // 5
//     console.log(uses.indexOf("apple")); // 0
//     console.log(uses.lastIndexOf("apple")); // 3
//     console.log(uses);
//     console.log(uses.indexOf("grape")); // -1
//     console.log(uses[6].indexOf("grape")); // 0

//     !SECTION Масиви методи

//     const users = ["apple", "banana", "orange", "apple", "kiwi", "banana"];
//     console.log(users.includes("kiwi")); // true
//     console.log(users.includes("grape")); // false

//     function getCommonElements(array, value) {
//         return array.includes(value); 
//     }
//     console.log(getCommonElements([1, 2, 3, 4, 5], 3)); // true
//     console.log(getCommonElements([1, 2, 3, 4, 5], 17));

//         function getCommonElements(array, value) {
//         if (array.includes(value)) {
//             return "Є в масиві";
//         } else {
//             return "Немає в масиві";
//         }
//     }
//     console.log(getCommonElements([1, 2, 3, 4, 5], 3)); // true
//     console.log(getCommonElements([1, 2, 3, 4, 5], 17));

//     function getCommonElements(array) {

//         let total = 0;
//         for (let i = 0; i < array.length; i += 1) {
//             total += array[i];
//         }
//         return total;
//     }
//     console.log(getCommonElements([1, 2, 3])); // 6
//     console.log(getCommonElements([10, 20, 30])); // 60
//     console.log(getCommonElements([-10, 0, 10])); // 0  
//     !SECTION код вище рахує суму всіх елементів масиву

//     const numbers = [1, 2, 3, 4, 5];
//     const firstElement = numbers[0];
//     const element1 = numbers[1];
//     const elemenr2 = numbers[2];
//     const element3 = numbers[3];

//     console.log(firstElement); // 1
//     console.log(element1); // 2
//     console.log(elemenr2); // 3
//     console.log(element3); // 4  

//     const fruits = ["apple", "plum", "pear", "orange"];
// const firstElement = fruits[0];
// const secondElement	= fruits[1];
// const lastElement = fruits  [3];
// console.log(firstElement);
// console.log(secondElement);
// console.log(lastElement);


// function myProject(number, value) {
//     const newArry = [];

//     for (let i = 0; i < number.length; i += 1) {
//         const num = number[i];

//         if (num > value) {
//             newArry.push(num);
//         }
//     }
//     return newArry;
// }

// console.log(myProject([1, 2, 3, 4, 5], 3)); // [4, 5]
// console.log(myProject([10, 20, 30, 40, 50], 25));
// console.log(myProject([5, 10, 15, 20, 25], 15));
// console.log(myProject([100, 200, 300, 400, 500], 350));
// console.log(myProject([7, 14, 21, 28, 35], 20));

// function myProject(title) {
//     const slug = title.toLowerCase().split(' ').join('-');
//     return slug;
// }
// console.log(myProject("Top 10 benefits of React framework")); // "top-10-benefits-of-react-framework"
// console.log(myProject("Azure Static Web Apps Overview"));
// console.log(myProject("10 Secrets of JavaScript Experts"));
// console.log(myProject("The Ultimate Guide to CSS"));
// console.log(myProject("How to become a Front-end Developer in 2023"));

// function makeArray(firstArray, secondArray, maxLength) {
//     const newArry = firstArray.concat(secondArray); //!SECTION об'єднує два масиви в один
//     if (newArry.length > maxLength) {  //!SECTION перевіряє чи довжина нового масиву більша за макс довжину
//         return newArry.slice(0, maxLength); //!SECTION якщо так, то обрізає новий масив до макс довжини [slise - метод який обрізає масив, 0 - починає з першого елемента, maxLength - до якого елемента обрізати]
//     }
//     return newArry;
// }

// console.log(makeArray(["Mango", "Poly"], ["Ajax", "Chelsea"], 3)); // ["Mango", "Poly", "Ajax"]
// console.log(makeArray(["Mango", "Poly", "Houston"], ["Ajax", "Chelsea"], 4)); // ["Mango", "Poly", "Houston", "Ajax"]
// console.log(makeArray(["Mango"], ["Ajax", "Chelsea", "Poly", "Houston"], 3));
// console.log(makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 2));

// =============== Об'єкти ==================

// const user = {
//     name: "Dima",
//     age: 16,
//     cyti: "Rivne"
// }
// // в цьому об'єкті є три властивості: name, age, city, в коді виконується доступ до цих властивостей через крапкову нотацію
// console.log(user.name); // "Dima"
// console.log(user.age); // 16
// console.log(user.cyti); // "Rivne"
// // ========================================
// // Task: Accessing object properties using bracket notation : Доступ до властивостей об'єкта за допомогою дужкової нотації
// // =================================
// const userKeys = Object.keys(user);
// console.log(userKeys); // ["name", "age", "city"]

// userKeys.forEach((key) => {
//     console.log(key); // "name", "age", "city" по черзі
// })
// // ======================================== в строках 720 - 725 виконується ітерація по масиву ключів об'єкта user за допомогою методу forEach, і виводяться ці ключі в консоль

// const userValues = Object.values(user);
// console.log(userValues); // ["Dima", 16, "Rivne"]
// userValues.forEach((value) => {
//     console.log(value); // "Dima", 16, "Rivne" по черзі
// })
// // ======================================== з рядка 728 - 732 використовується метод Object.values для отримання масиву значень властивостей об'єкта user, а потім за допомогою forEach виводяться ці значення в консоль по черзі

// const userEntries = Object.entries(user);
// console.log(userEntries); // [["name", "Dima"], ["age", 16], ["city", "Rivne"]]
// userEntries.forEach(([key, value]) => {
//     console.log(`${key}: ${value}`); 
//     // "name: Dima"
//     // "age: 16"
//     // "city: Rivne"
// })
// // ======================================== в рядках 735 - 741 використовується метод Object.entries для отримання масиву пар ключ-значення об'єкта user, а потім за допомогою forEach виводяться ці пари в консоль у форматі "ключ: значення"

    // function getLastElementMeta(array) {
    //     const last = array.length -1;
    //     const lastValue = array[last];
    //     return [last,lastValue];

    // }
    // console.log(getLastElementMeta(["apple", "peach", "pear", "banana"]));
    // console.log(getLastElementMeta(["apple", "peach", "pear"]));
    // console.log(getLastElementMeta(["apple", "peach"]));

//     function getExtremeElements(array) {

//         const first = array[0];
//         // Потрібно взяти останній ЕЛЕМЕНТ масиву, а не індекс
//         const last = array[array.length - 1];
//         return [first, last];
//     }

// console.log(getExtremeElements([1, 2, 3, 4, 5]));
// console.log(getExtremeElements(["Earth", "Mars", "Venus"]));
// console.log(getExtremeElements(["apple", "peach", "pear", "banana"]));

// const planets = ["Earth", "Mars", "Venus", "Jupiter", "Saturn"];
// const result = planets.slice(1, 3);
// console.log(result); // ["Mars", "Venus"]

// function getSlice(array, value) {
//   const i = array.indexOf(value);

//   if (i === -1) {
//     return [];
//   }

//   return array.slice(0,i + 1);
// }

// console.log(getSlice(["Mango", "Poly", "Ajax"], "Poly"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Ajax"));
// console.log( getSlice(["Mango", "Poly", "Ajax"], "Mango"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Jacob"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Casey"));

// const array = ["p","i","s","k"];
// array.push("a");
// console.table(array);

// Код прикладу створює порожній масив tags і за допомогою циклу for додає рядки виду "tag-0", "tag-1", "tag-2" до масиву.
//  Кожен рядок формується за допомогою шаблонного рядка, де значення i в циклі використовується для створення унікального тега на кожній ітерації.
//  У результаті ми отримуємо масив tags, що містить усі додані значення.

// const tags = [];

// for (let i = 1; i < 9; i++) {
// tags.push(`tags-${i}`);
// }
// console.log(tags);

//============================================================================================

// function createArrayOfNumbers(min, max) {
//   const finish = [];
//   for (let i = min; i <= max; i++) {
//     finish.push(i);
//   }
//   return finish;
// }
// console.log(createArrayOfNumbers(1, 3));
// console.log(createArrayOfNumbers(14, 17));
// console.log(createArrayOfNumbers(29, 34));
// console.log(createArrayOfNumbers());

// const array = ["MangoBigBos","MangoSmolNigers","MangoBOb"];

// for (let i = 0; i < array.length;i++) {
//   console.log(array[i]);
// }

// function calculateTotalPrice(order) {
//   let total = 0
//   for (let i = 0; i < order.length;i++ ) {
//    total += order[i];
//   }
//   return total;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));
// console.log(calculateTotalPrice());

// ||===============================================================================||

// function getEvenNumbers(start, end) {
//   let result = [];
  
//   for (let i = start; i <= end; i++) {
//     if (i % 2 === 0)
//       result.push(i);
//   } 
//   return result;
// }
// console.log(getEvenNumbers(2, 5));
// console.log(getEvenNumbers(3, 11));
// console.log(getEvenNumbers(6, 12));
// console.log(getEvenNumbers(8, 8));
// console.log(getEvenNumbers(7, 7));

/*
Функція getEvenNumbers(start, end)
-----------------------------------
Призначення:
  Повертає масив усіх парних чисел у діапазоні від start до end включно.

Параметри:
  start - початок діапазону
  end   - кінець діапазону

Логіка:
  - Проходимо по всіх числах від start до end.
  - Якщо число парне, додаємо його в масив result.
  - Після завершення циклу повертаємо масив парних чисел.
  - Якщо парних чисел немає, повертається порожній масив [].
*/


// ||========================================================||

// const array = ["Mango","Poly", "Ajax"];
// console.log(array.includes("Poly"));

// const fruits = ["apple", "banana", "orange"];

// if (fruits.includes("banana")) {
//   console.log("The array has an element banana");
// } else {
//   console.log("Array does not contain banana element");
// }


// function checkStorage(storage, item) {
//   const LowerCase = item.toLowerCase();
//   const find = storage.includes(LowerCase);
//     return find ?`${LowerCase} is available to order!` : "Sorry! We are out of stock!"; 
// }
// console.log(checkStorage(["apple", "plum", "pear"], "plum"));
// console.log(checkStorage(["apple", "plum", "pear"], "pLuM"));
// console.log(checkStorage(["apple", "plum", "pear"], "pear"));
// console.log(checkStorage(["apple", "plum", "pear"], "pEAr"));
// console.log(checkStorage(["apple", "plum", "pear"], "orange"));
// console.log(checkStorage(["apple", "plum", "pear"], "carrot"));

//!SECTION Перебирає елементи двох масивів і повертає новий масив, який містить лише ті елементи, які присутні в обох вхідних масивах.

// function getCommonElements(array1, array2) {
//   const newArray = [];

//   for (let i = 0; i < array1.length; i++) {
//     array2.includes(array1[i]) ? newArray.push(array1[i]) : false;
//   }

//   return newArray;
// }
// console.log(getCommonElements([1, 2, 3], [2, 4])); // [2]
// console.log(getCommonElements([1, 2, 3], [2, 1, 17, 19])); // [1, 2]
// console.log(getCommonElements([24, 12, 27, 3], [12, 8, 3, 36, 27])); // [12, 27, 3]
// console.log(getCommonElements([10, 20, 30, 40], [4, 30, 17, 10, 40])); // [10, 30, 40]
// console.log(getCommonElements([1, 2, 3], [10, 20, 30])); // []

//!SECTION приклад використання циклу for...of для ітерації по масиву планет і виведення кожної планети в консоль.

// const planets = ["Earth", "Mars", "Venus"];

// for (const planet of planets) {
//   console.log(planet);
// }

// function calculateTotalPrice(order) {
//   let total = 0;
//   for (let num of order) {
//     total += num;
//   }
//   return total;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));

// function calculateTotalPrice(order) {
//   let total = 0;
//   for (let num of order) {
//     total += num;
//   }
//   return total;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));
// console.log(calculateTotalPrice([]));\

// function sum (a,b) {
//   console.log(arguments);
//   return a + b;
// }
// console.log(sum(1,2));

// function multiply() {
//   let total = 1;

//   for (const arg of arguments) {
//     total *= arg;
//   }
//   return total;
// }
// console.log(multiply(1, 2, 3)); // 6
// console.log(multiply(1, 2, 3, 4)); // 24
// console.log(multiply(1, 2, 3, 4, 5)); // 120

// function foo() {
//   const args = Array.from(arguments) ;
//   return args.join("-");
// }
// console.log(foo(1, 2, 3)); // "1-2-3"
// console.log(foo("apple", "banana", "orange")); // "apple-banana-orange"

//!SECTION Використання методу toReversed() для створення нового масиву з елементами в зворотному порядку без зміни оригінального масиву.

// function createReversedArray() {
//   const args = Array.from(arguments);
//   return args.toReversed();
// }
// console.log(createReversedArray(1, 2, 3)); // [3, 2, 1]

// function greet(username = "Guest") {
//   console.log(`Hello, ${username}!`);
// }

// greet("Jacob"); // "Hello, Jacob!"
// greet();        // "Hello, Guest!"

// function name(username = "Guest") {
//   console.log(`hello,${username}!`);
// }
// name("Dima");
// name();

// function count(from, to, step = 1) {
//   console.log(`from: ${from}, to: ${to}, step: ${step}`);

//   for (let i = from; i <= to; i += step) {
//   // ... 
//   }
// }

// count(1, 15, 4); // "from: 1, to: 15, step: 4"
// count(1, 15); // "from: 1, to: 15, step: 1"

// function calculateTax(amount, taxRate = 0.2) {
//   return amount * taxRate;
// }
// console.log(calculateTax(100, 0.1));
// console.log(calculateTax(200, 0.1));
// console.log(calculateTax(100, 0.2));
// console.log(calculateTax(200, 0.2));
// console.log(calculateTax(100, 0.3));
// console.log(calculateTax(200, 0.3));

//!SECTION Функціональний вираз для множення трьох чисел
// const multyply = function (a,b,c) {
//   return a * b * c;
// }
// console.log(multyply(2,3,4));

// function fnA () {
//   console.log("Hello");
//   fnB();
//   console.log("Goodbye");
// }
// function fnB () {
//   console.log("I am fnB");
//   fnA();
//   console.log("fnB is done");
//   return;
// }
// // fnA();
// // fnB();

// const apartment = {
//   imgUrl: "https://via.placeholder.com/640x480",
//   descr : "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
//   tags: ["premium", "promoted", "top"],
// }

// console.log(apartment);

// const user = {
//   name: "Jacques Gluke",
//   tag: "jgluke",
//   location: {
//     country: "Jamaica",
//     city: "Ocho Rios",
//   },
//   stats: {
//     followers: 5603,
//     views: 4827,
//     likes: 1308,
//   },
// };

// console.log(user);

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
//   location: {
//     Country: "Ukarain",
//     City: "Rivne",
//   },
//     hobbies: ["swimming", "music", "sci-fi"],
// };

// const bookLocation = book.location.Country;
// console.log(bookLocation);

// const bookHobi = book.hobbies.length;
// console.log(bookHobi);

// const bookTitle = book.title;
// console.log(bookTitle); // "The Last Kingdom"

// const bookGenres = book.genres;
// console.log(bookGenres); // ["historical prose", "adventure"]

// const bookPrice = book.price;
// console.log(bookPrice); // undefined

// const apartment = {
//   imgUrl: "https://via.placeholder.com/640x480",
//   descr: "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
//   tags: ["premium", "promoted", "top"],
//   owner: {
//     name: "Henry",
//     phone: "982-126-1588",
//     email: "henry.carter@aptmail.com",
//   },
// };

// const ownerName = apartment.owner.name;
// const ownerPhone = apartment.owner.phone;
// const ownerEmail = apartment.owner.email;
// const numberOfTags = apartment.tags.length;
// const firstTag = apartment.tags[0];
// const lastTag = apartment.tags[2];
// console.log(lastTag);

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
// };

// console.log(book.title); // "The Last Kingdom" 
// console.log(book["title"]); // "The Last Kingdom" 

// console.log(book.genres); // ["historical prose", "adventure"]
// console.log(book["genres"]); // ["historical prose", "adventure"]

// const propKey = "author";
// console.log(book.propKey); // undefined
// console.log(book[propKey]); // "Bernard Cornwell"

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
// };

// book.rating = 9;
// book.isPublic = false;
// book.genres.push("drama");
// book.title = "Harry Poter";

// console.log(book.rating); // 9
// console.log(book.isPublic); // false
// console.log(book.genres); // ["historical prose", "adventure", "drama"]
// console.log(book.title);

// const apartment = {
//   imgUrl: "https://via.placeholder.com/640x480",
//   descr: "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
//   tags: ["premium", "promoted", "top"],
//   owner: {
//     name: "Henry",
//     phone: "982-126-1588",
//     email: "henry.carter@aptmail.com",
//   },
// };

// apartment.price = 5000;
// apartment.rating = 4.7;
// apartment.owner.name = ("Henry Sibola");
// apartment.tags.push("trusted");

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
// };

// book.pageCount = 836;
// book.originalLanguage = "en";
// book.translations = ["ua", "ru"];
// book.price = {
//   hardcover: 39,
//   softcover: 29,
// };

// console.log(book.pageCount); // 836
// console.log(book.originalLanguage); // "en"
// console.log(book.translations); // ["ua", "ru"]

// console.log(book)

// const name = "Mango";
// const age = 5;

// const user = {
//   name,
//   age,
// };

// console.log(user.name);
// console.log(user.age);

// const propName = "name";
// const user = {
//   age: 25,
//   // ключ цієї властивості буде взято зі значення змінної propName
//   [propName]: "Henry Sibola",
// };

// console.log(user.name); // "Henry Sibola"

// function calculateTotalPrice(order) {
//   let total = 0;
//   for (let num of order) {
//     total += num;
//   }
//   return total;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));
// console.log(calculateTotalPrice([]));

//   const apartment = {
//   descr: "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
// };

// const keys = [];
// const values = [];
// for (const kay in apartment) {
//   keys.push(kay);
//   values.push(apartment[kay]);
// }
// console.log(keys);
// console.log(values);


// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   rating: 8.38,
// };

// const keys = Object.keys(book);
// const values = Object.values(book);
// console.log(keys);
// console.log(values);

// const apartment = {
//   descr: "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
// };
// const values = [];
// const keys = Object.keys(apartment);

// for (let key of keys) {
//   values.push(apartment[key]);
// }
// console.log(values);
// console.log(keys);

// function countProps(object) {
//   let propCount = 0;

//   const keys = Object.keys(object)
//   console.log("🚀 ~ countProps ~ keys:", keys)
//   for (const key in object) {
//     if (object.hasOwnProperty(key)) {
//       propCount += 1;
//     }
//   }

//   return propCount;
  
  
// }
// console.log(countProps({})); // 0
// console.log(countProps({ name: "Mango", age: 2 })); // 2
// console.log(countProps({ mail: "})", isOnline: true, score: 500 })); // 3

// const apartment = {
//   descr: "Spacious apartment in the city center",
//   rating: 4,
//   price: 2153,
// };
// //!SECTION Object.keys(...) - метод який повертає масив ключів об'єкта
// const keys = Object.keys(apartment);
// console.log("🚀 ~ keys:", keys)
// //!SECTION Object.values(...) - метод який повертає масив значень об'єкта
// const values = Object.values(apartment);
// console.log("🚀 ~ values:", values)

//!SECTION Функція рахує суму всіх значень властивостей об'єкта salaries і повертає цю суму. Якщо об'єкт порожній, повертає 0.

// function countTotalSalary(salaries) {
//   let totalSalary = 0;

//   // const keys = Object.values(salaries);

//   for (let num of Object.values(salaries)) {
//     totalSalary += num;
//   }
//   return totalSalary;
// }
// console.log(countTotalSalary({})); // 0
// console.log(countTotalSalary({ mango: 100, poly: 150, alfred: 80 })); // 330
// console.log(countTotalSalary({ kiwi: 200, poly: 50, ajax: 150 })); // 400

// const user = {
//   name: "Alice",
//   age: 25,
//   greet(){
//     console.log(`Hello, my name is ${this.name}`);
//   }
// };
// user.greet(); // "Hello, my name is Alice"

// function getProductPrice(productName) {
//   const products = [
//     { name: "Radar", price: 1300, quantity: 4 },
//     { name: "Scanner", price: 2700, quantity: 3 },
//     { name: "Droid", price: 400, quantity: 7 },
//     { name: "Grip", price: 1200, quantity: 9 },
//   ];

//   const searchToProduktName = productName;

//   for (const prod of products)
//     if (prod.name === searchToProduktName) {
//       return prod.price;
//     }
//     return null;
// }
// console.log(getProductPrice("Radar"));
// console.log(getProductPrice("Grip"));
// console.log(getProductPrice("Scanner"));
// console.log(getProductPrice("Droid"));
// console.log(getProductPrice("Engine"));


  // const products = [
  //   { name: "Radar", price: 1300, quantity: 4 },
  //   { name: "Scanner", price: 2700, quantity: 3 },
  //   { name: "Droid", price: 400, quantity: 7 },
  //   { name: "Grip", price: 1200, quantity: 9 },
  // ];

  // const nm = [];
  // console.log("🚀 ~ nm:", nm)
  // const qy = [];
  // console.log("🚀 ~ qy:", qy)

  // for (const item of products) {
  //   nm.push(item.name);
  //   qy.push(item.quantity);
  // }


//    const books = [
//   { title: "The Last Kingdom", author: "Bernard Cornwell", rating: 8.2 },
//   { title: "Beside Still Waters", author: "Robert Sheckley", rating: 9 },
//   { title: "The Tell-Tale Heart", author: "Edgar Allan Poe", rating: 6.8 }
// ];

// let totalRating = 0;

// for (const item of books) {
//   totalRating += item.rating;
// }

// const average = totalRating / books.length;

// console.log(average);

// function getAllPropValues(propName) {
//   const products = [
//     { name: "Radar", price: 1300, quantity: 4 },
//     { name: "Scanner", price: 2700, quantity: 3 },
//     { name: "Droid", price: 400, quantity: 7 },
//     { name: "Grip", price: 1200, quantity: 9 },
//   ];

//   const result = [];

//   for (const product of products) {
//     if (product[propName] !== undefined) {
//       result.push(product[propName]);
//     }
//   }

//   return result;

// }

// console.log(getAllPropValues("name"));
// console.log(getAllPropValues("price"));
// console.log(getAllPropValues("quantity"));
// console.log(getAllPropValues(""));

// function calculateTotalPrice(productName) {
//   const products = [
//     { name: "Radar", price: 1300, quantity: 4 },
//     { name: "Scanner", price: 2700, quantity: 3 },
//     { name: "Droid", price: 400, quantity: 7 },
//     { name: "Grip", price: 1200, quantity: 9 },
//   ];

//   for (const prod of products) {
//     if (prod.name === productName) {
//       return prod.price * prod.quantity;
//     }
//   }
// return `Product ${productName} not found!`;
// }
// console.log(calculateTotalPrice("Blaster"));
// console.log(calculateTotalPrice("Radar"));
// console.log(calculateTotalPrice("Droid"));
// console.log(calculateTotalPrice("Grip"));
// console.log(calculateTotalPrice("Scanner"));

// const obj = {
//   function(num) {
//     console.log(`hello i'm num: ${num}`)
//   }
// }

// obj.function(5);
// obj.function(10);


// const atTheOldToad = {
//   potions: [],

//   getPotions() {
//     return ("List of all available potions")
//   },

//   addPotion(potionName) {
//     return (`Adding ${potionName}`)
//   }
// }
// console.log( atTheOldToad.getPotions);
// console.log(atTheOldToad.addPotion("Invisibility"));
// console.log(atTheOldToad.addPotion("Power potion"));

// function calculateTotalPrice(productName) {
//   const products = [
//     { name: "Radar", price: 1300, quantity: 4 },
//     { name: "Scanner", price: 2700, quantity: 3 },
//     { name: "Droid", price: 400, quantity: 7 },
//     { name: "Grip", price: 1200, quantity: 9 },
//   ];

//   for (const prob of products) {
//     if (prob.name === productName) {
//       return prob.price * prob.quantity;
//     }
//   }
//   return undefined;
// }

// console.log(calculateTotalPrice("Radar"));

// class car {
//   #price
//   constructor(brand,model,power,color,price) {
//     this.brand = brand;
//     this.model = model;
//     this.power = power;
//     this.color = color;
//     this.price = power;
//   }
// }

// const autoBMW = new car("BMW", "Q7", 330, "black", 12_000);
// console.log("🚀 ~ autoBMW:", autoBMW)
// autoBMW.price = 1_000;

// function deliverPizza(pizzaName) {
//   return `Delivering ${pizzaName} pizza.`;
// }

// function makePizza(pizzaName) {
//   return `Pizza ${pizzaName} is being prepared, please wait...`;
// }

// function makeMessage(pizzaName, callback) {
//   return callback(pizzaName);
// }

// console.log(makeMessage("Royal Grand", makePizza))
// console.log(makeMessage("Ultracheese", deliverPizza))


// function greet(name) {
//   console.log(`Welcome ${name}!`);
// }

// function notify(name) {
//   console.log(`Dear ${name}, your room will be ready in 30 minutes`);
// }

// function registerGuest(name, callback) {
//   console.log(`Registering ${name}!`);
//   callback(name);
// }

// registerGuest("Mango", greet); // "Registering Mango!"
// 															 // "Welcome Mango!"

// registerGuest("Mango", notify); // "Registering Mango!"
// 																// "Dear Mango, your room will be ready in 30 minutes"

// const arrey = [1,2,3,4,5,6,7,8,9];

// arrey.forEach(function (numb,index){
//   console.log(`Number ${numb} and index ${index}`);
// });

// function calculateTotalPrice(orderedItems) {
//   let totalPrice = 0;


//   orderedItems.forEach(function callback(number){
//     totalPrice += number;
//   });

//   return totalPrice;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));

// function filterArray(numbers, value) {
//   let newArret = [];

//   numbers.forEach(num => {
//     if(num > value) {
//       newArret.push(num)
//     } else {
//       return [];
//     }
//   });
//   return newArret;
// }
// console.log(filterArray([1, 2, 3, 4, 5], 3));
// console.log(filterArray([1, 2, 3, 4, 5], 4));
// console.log(filterArray([1, 2, 3, 4, 5], 5));
// console.log(filterArray([12, 24, 8, 41, 76], 3));
// console.log(filterArray([12, 24, 8, 41, 76], 20));
 
// const atTheOldToad = {
//   potions: ["Speed potion", "Stone skin"],
//   getPotions() {
//     return this.potions;
//   },
// };
// console.log(atTheOldToad.getPotions());


// const atTheOldToad = {
//   potions: ["Speed potion", "Stone skin"],
//   getPotions() {
//     return this.potions;
//   },
//   addPotion(potionName) {
//    this.potions.push(potionName);
//     return this.potions; // ← ось це повертає масив
//   },
// };

// console.log(atTheOldToad.addPotion("Invisibility"));
// console.log(atTheOldToad.addPotion("Power potion"));

// const bookShelf = {
//   books: [
// 		{ title: "The Last Kingdom", rating: 8 }, 
// 		{ title: "The Mist", rating: 6 }
// 	],
// 	getBooks() {
// 		return this.books;
// 	}
// };

// const bookShelf = {
//   books: [
// 		{ title: "The Last Kingdom", rating: 8 }, 
// 		{ title: "The Mist", rating: 6 }
// 	],
//   getBooks() {
//     return this.books;
//   },
//   addBook(newBook) {
//     this.books.push(newBook);
//   }
// };

// bookShelf.addBook({ title: "Dream Guardian", rating: 9 });
// console.log(bookShelf.books);

// const atTheOldToad = {
//   potions: [
//     { name: "Speed potion", price: 460 },
//     { name: "Stone skin", price: 520 },
//   ],
//   getPotions() {
//     return this.potions;
//   },
//   addPotion(newPotion) {
//     this.potions.push(newPotion);
//     return this.potions;
//   },
//   getTotalPrice() {

//     let totalPrice = 0;
//     for (const potion of this.potions) {
//       totalPrice += potion.price;
//     }
//     return totalPrice;
//   },
// };
// console.log(atTheOldToad.addPotion({ name: "Invisibility", price: 620 }));

// function multyolat() {
//   console.log(arguments);
// }
// multyolat(1,2,3,4,5);

// function multiply(...args) {
//   console.log(args);
// }

// multiply(1, 2); // [1, 2]
// multiply(1, 2, 3); // [1, 2, 3]
// multiply(1, 2, 3, 4); // [1, 2, 3, 4]

// function add(...args) {

//   let totalSum = 0;

//   for (let i = 0; i < args.length; i++){
//     totalSum += args[i];
//   }
//   return totalSum;
// }
// console.log(add(15, 27));

// function multiply(first, second, ...args) {
//   console.log(first, second, args);
// }

// multiply(1, 2); // 1 2
// multiply(1, 2, 3); // 1 2 [3] 
// multiply(1, 2, 3, 4); // 1 2 [3, 4]

// function addOverNum(value,...args) {
//   let totalSum = 0;

//   for (let i = 0; i < args.length; i++) {
//     if (args[i] > value) {
//        totalSum += args[i];
//     }
//   }
//   return totalSum;
// }
// console.log(addOverNum(50, 15, 27));
// console.log(addOverNum(10, 12, 4, 11, 48, 10, 8));

// const temps = [1, 43, -109, 342, 1, -21, 5];

// console.log(...temps);

// console.log(Math.max(...temps));
// console.log(Math.min(...temps));

// const first = { propA: 5, propB: 10, propC: 50 };
// const second = { propC: 15 };

// const third = { propB: 20, ...first, ...second };
// console.log(third);

// const fourth = { ...first, ...second, propB: 20 };
// console.log(fourth);

// const fifth = { ...first, propB: 20, ...second };
// console.log(fifth);


// const defaultSettings = {
//   theme: "light",
//   public: true,
//   withPassword: false,
//   minNumberOfQuestions: 10,
//   timePerQuestion: 60,
// };
// const overrideSettings = {
//   public: false,
//   withPassword: true,
//   timePerQuestion: 30,
// };

// const finalSettings = {
//   ...defaultSettings,
//   ...overrideSettings,
// };
// console.log("🚀 ~ finalSettings:", finalSettings)

// const calculateTotalPrice = (quantity, pricePerItem) => {
//   return quantity * pricePerItem;
// };
// console.log(calculateTotalPrice(5, 100));

// const fu = (a,b,c) => (a + b) * c;
// console.log(fu(1,2,3))

// const fu2 = (...args) => {
//   console.log(args);
// };
// console.log(fu2(1,2,3,4,5,6,7,8,9));

// const numbers = [5, 10, 15, 20, 25, 30];

// // numbers.forEach(function(namber, index){
// //   console.log(`Index: ${index}, value${namber}`);
// // });

// numbers.forEach((number, index)=> {
//   console.log(`Index: ${index}, value: ${number}`);
// });

// const numbers = [5, 10, 15, 20, 25];

// const logMessage = (number, index) => {
//   console.log(`Index ${index}, value ${number}`);
// };

// numbers.forEach(logMessage);

// const calculateTotalPrice = (orderedItems) => {
//   let totalPrice = 0;

//   orderedItems.forEach((item) => {
//     totalPrice += item;
//   });

//   return totalPrice;
// }
// console.log(calculateTotalPrice([12, 85, 37, 4]));

// const filterArray = (numbers, value) => {
//   const filteredNumbers = [];

//   numbers.forEach((number) => {
//     if (number > value) {
//       filteredNumbers.push(number);
//     }
//   });

//   return filteredNumbers;
// };

// function fu3(callback) {
//   console.log("hello...");
//   callback(); // викликаємо ту функцію, що передали
// }

// function sayHi() {
//   console.log("I am a callback!");
// }

// function sayNigga() {
//   console.log("hello niga!")
// }

// fu3(sayNigga);

// const dirtyMultiply = (array, value) => {
//   for (let i = 0; i < array.length; i += 1) {
//     array[i] = array[i] * value;
//   }
// };

// const numbers = [1, 2, 3, 4, 5];
// dirtyMultiply(numbers, 2);
// // Відбулася мутація вихідних даних - масиву numbers
// console.log(numbers); // [2, 4, 6, 8, 10]

// const fu4 = (arrey,value) => {
//   const newArrey = [];

//   arrey.forEach(element => {
//     newArrey.push(element * value)
//   });

//   return newArrey;
// }

// const numbers = [1, 2, 3, 4, 5];
// const doubleNumbers = fu4(numbers,2)

// console.log(numbers); // [1, 2, 3, 4, 5]
// console.log(doubleNumbers); // [2, 4, 6, 8, 10]

// const changeEven = (numbers, value) =>{
//   const newArrey = [];

//   numbers.forEach(number => {
//     if( number % 2 === 0){
//     newArrey.push(number + value);
//     } else {
//       newArrey.push(number);
//     }
//   });

//   return newArrey;
// }

// console.log(changeEven([1, 2, 3, 4, 5], 10));

// const planets = ["Earth", "Mars", "Venus", "Jupiter"];

// const planetUperCase = planets.map(planet =>
//   planet.toUpperCase()
// )
// console.log(planetUperCase);

// const planetsLoweCase = planets.map(planet =>
//   planet.toLowerCase()
// )
// console.log(planetsLoweCase);

// const planetsJoin = planets.map(planet =>
//   planet.length
// )
// console.log(planetsJoin)

// const students = [
//   { name: "Mango", score: 83 },
//   { name: "Poly", score: 59 },
//   { name: "Ajax", score: 37 },
//   { name: "Kiwi", score: 94 },
//   { name: "Houston", score: 64 },
// ];

// const names = students.map(student => student.name);
// console.log(names)

// const students = [
//   { name: "Mango", courses: ["mathematics", "physics"] },
//   { name: "Poly", courses: ["science", "mathematics"] },
//   { name: "Kiwi", courses: ["physics", "biology"] },
// ];

// const mappedCourses = students.map(student => student.courses);
// console.log(mappedCourses) // [["mathematics", "physics"], ["science", "mathematics"], ["physics", "biology"]]

// const flattenedCourses = students.flatMap(student => student.courses);
// console.log(flattenedCourses) // ["mathematics", "physics", "science", "mathematics", "physics", "biology"];

// Приклад використання:



// const getUserEmails = (users) => {
//   const allEmail = []

//   const fu = users.map(f => allEmail.push(f.email));
//   return allEmail;
// };
// const emails = getUserEmails([
//   {
//     name: "Moore Hensley",
//     email: "moorehensley@indexia.com",
//     eyeColor: "blue",
//     friends: ["Sharron Pace"],
//     isActive: false,
//     balance: 2811,
//     skills: ["ipsum", "lorem"],
//     gender: "male",
//     age: 37,
//   },
// ]);
// console.log(emails)

// const values = [51, -3, 27, 21, -68, 42, -37];

// const positiveValues = values.filter(value => value >= 0);
// console.log(positiveValues); // [51, 27, 21, 42]
// // до positiveValues потрапили всі елементи масиву values, які задовольнили умову колбека, тобто були >= 0  

// const negativeValues = values.filter(value => value < 0);
// console.log(negativeValues); // [-3, -68, -37]
// // до negativeValues потрапили всі елементи масиву values, які задовольнили умову колбека, тобто були < 0  

// const bigValues = values.filter(value => value > 1000);
// console.log(bigValues); // []
// // до bigValues потрапили всі елементи масиву values, які задовольнили умову колбека, тобто були > 1000

// console.log(values); // [51, -3, 27, 21, -68, 42, -37]
// // Оригінальний масив values не змінився

// const numbers = [17, 24, 82, 61, 36, 18, 47, 52, 73];

// const evenNumbers = numbers.filter(num => num % 2 === 0);
// console.log("🚀 ~ evenNumbers:", evenNumbers)
// const oddNumbers = numbers.filter(num => num % 2 !== 0);
// console.log("🚀 ~ oddNumbers:", oddNumbers)

// const LOW_SCORE = 50;
// const HIGH_SCORE = 80;
// const students = [
//   { name: "Mango", score: 83 },
//   { name: "Poly", score: 59 },
//   { name: "Ajax", score: 37 },
//   { name: "Kiwi", score: 94 },
//   { name: "Houston", score: 64 },
// ];

// const best = students.filter(student => student.score >= HIGH_SCORE);
// console.log(best); // Масив об'єктів з іменами Mango і Kiwi

// const worst = students.filter(student => student.score < LOW_SCORE);
// console.log(worst); // Масив з одним об'єктом Ajax

// const average = students.filter(
//   (student) => student.score >= LOW_SCORE && student.score < HIGH_SCORE
// );
// console.log(average); // Масив об'єктів з іменами Poly і Houston

// const books = [
//   {
//     title: "The Last Kingdom",
//     author: "Bernard Cornwell",
//     rating: 8.38,
//   },
//   {
//     title: "Beside Still Waters",
//     author: "Robert Sheckley",
//     rating: 8.51,
//   },
//   {
//     title: "The Tell-Tale Heart",
//     author: "Edgar Allan Poe",
//     rating: 7.75,
//   },
//   { title: "Redder Than Blood", author: "Tanith Lee", rating: 7.94 },
//   { title: "Enemy of God", author: "Bernard Cornwell", rating: 8.67 },
// ];

// const MIN_RATING = 8;
// const AUTHOR = "Bernard Cornwell";

// const topRatedBooks = books.filter(book => book.rating >= MIN_RATING);
// console.log("🚀 ~ topRatedBooks:", topRatedBooks)
// const booksByAuthor = books.filter(book => book.author === AUTHOR);
// console.log("🚀 ~ booksByAuthor:", booksByAuthor)

// const players = {
//   mango: 1270,
//   poly: 468,
//   ajax: 710,
//   kiwi: 244,
// };
// const playtimes = Object.values(players); // [1270, 468, 710, 244]

// const totalPlayTime = playtimes.reduce((previousValue,num) => {
//   return previousValue + num
// },0);

// const averagePlayTime = totalPlayTime / playtimes.length;

// const players = [
//   { name: "Mango", playtime: 1270, gamesPlayed: 4 },
//   { name: "Poly", playtime: 469, gamesPlayed: 2 },
//   { name: "Ajax", playtime: 690, gamesPlayed: 3 },
//   { name: "Kiwi", playtime: 241, gamesPlayed: 1 },
// ];

// const totalAveragePlaytimePerGame = players.reduce((total,hours) => {
//   return total + hours.playtime
// },0);

// const average = totalAveragePlaytimePerGame / players.gamesPlayed;

// const students = [
//   { name: "Mango", score: 83, courses: ["mathematics", "physics"] },
//   { name: "Poly", score: 59, courses: ["science", "mathematics"] },
//   { name: "Ajax", score: 37, courses: ["physics", "biology"] },
//   { name: "Kiwi", score: 94, courses: ["literature", "science"] },
// ];

// const sortByAsceding = students.toSorted((a, b) => a.score - b.score)
// const name = sortByAsceding.map(student => student.name)
// console.log(name)

// const stu = students.toSorted((a,b) => a.score - b.score).map(student => student.name)
// console.log(stu)

// const cours = students.flatMap(student => student.courses).filter((cours,index,arrey) => arrey.indexOf(cours) === index).toSorted((a,b) => a.localeCompare(b));
// console.log(cours)

// const books = [
//   {
//     title: "The Last Kingdom",
//     author: "Bernard Cornwell",
//     rating: 8.38,
//   },
//   {
//     title: "Beside Still Waters",
//     author: "Robert Sheckley",
//     rating: 8.51,
//   },
//   {
//     title: "The Tell-Tale Heart",
//     author: "Edgar Allan Poe",
//     rating: 7.75,
//   },
//   { title: "Redder Than Blood", author: "Tanith Lee", rating: 7.94 },
//   {
//     title: "The Dreams in the Witch House",
//     author: "Howard Lovecraft",
//     rating: 8.67,
//   },
// ];
// const MIN_BOOK_RATING = 8;

// const names = books.filter((rat) => rat.rating > MIN_BOOK_RATING).map(book => book.author).toSorted((a,b) => a.author.localeCompare(b));
// console.log(names)

// const animal = {
//   legs: 4,
// };

// const dog = Object.create(animal);
// dog.name = "Mango";

// console.log(dog); // { name: "Mango", [[Prototype]]: animal }

// const parent = {
//   name: "Stacey",
//   surname: "Moore",
//   age: 54,
//   heritage: "Irish",
// };

// const child = Object.create(parent);
// child.name = "Jason";
// child.age = 27;
// console.log(child)

  // const customer = {
  // 	username: "Jacob"
  // };

  // const animal = { 
  // 	legs: 4 
  // };

  // const dog = Object.create(animal);
  // dog.name = "Mango";

  // console.log(dog); // { name: "Mango", [[Prototype]]: animal }

  // console.log(animal.isPrototypeOf(dog)); // true
  // console.log(dog.isPrototypeOf(animal)); // false
  // console.log(customer.isPrototypeOf(dog)); // false

// const animal = {
//   legs: 4,
// };
// const dog = Object.create(animal);
// dog.name = "Mango";

// console.log(dog); // {name: "Mango", [[Prototype]]: animal}
// console.log(dog.name); // "Mango"
// console.log(dog.legs); // 4
// console.log(dog.hasOwnProperty("name")); // true
// console.log(dog.hasOwnProperty("legs")); // false

// const animal = { legs: 4 };
// const dog = Object.create(animal);
// dog.name = "Mango";

// for (const key in dog) {
// 	if(dog.hasOwnProperty(key)) {
// 		console.log(key); // "name"
// 	}
// }

// const animal = { legs: 4 };
// const dog = Object.create(animal);
// dog.name = "Mango";

// console.log(Object.keys(dog)); // ["name"]
// console.log(Object.values(dog)); // ["Mango"]

// for(const key of Object.keys(dog)) {
// 	console.log(key); // "name"
// }

// const objC = { c: "objC prop" };

// const objB = Object.create(objC);
// objB.b = "objB prop";

// const objA = Object.create(objB);
// objA.a = "objA prop";

// console.log(objA); // { a: "objA prop", [[Prototype]]: objB }
// console.log(objB); // { b: "objB prop", [[Prototype]]: objC }
// console.log(objC); // { c: "objC prop", [[Prototype]]: Object }

// const objB = {
// 	b: "objB prop"
// };

// const objA = Object.create(objB);
// objA.a = "objA prop";

// console.log(objA);

// const employee = {
//   baseSalary: 30000,
//   overtime: 10,
//   rate: 20,
//   getWage() {
//     return this.baseSalary + this.overtime * this.rate;
//   },
// };

// employee.getWage();

// class user {

// }

// const mango = new user();
// console.log(mango)

// const poly = new user();
// console.log(poly)

// class User {
//   constructor(name,email) {
//     console.log(name,email)
//   }
// }

// const mango = new User("Dima", "dimakjkarpinski@gmail.com");
// console.log("🚀 ~ mango:", mango)

// class User {
//   constructor(name,email) {
//     this.name = name;
//     this.email = email;
//   }
// }

// const mango = new User("Dima", "dimakjkarpinski@gmail.com");
// console.log("🚀 ~ mango:", mango)

// const poly = new User("Kola", "kolakarp1990@gmail.com");
// console.log("🚀 ~ mango:", poly)

// class Car {
//   constructor(brand,model,price) {
//     this.brand = brand;
//     this.model = model;
//     this.price = price;
//   }
// }

// const s = new Car("Audi", "Q3", 36000)
// console.log(s);

// class Users {
//   constructor(params) {
//     this.name = params.name;
//     this.email = params.email;
//   }
// }

// const user = new Users({
//   name: "Poly",
//   email: "pinisKonia@gmail.com"
// });

// console.log(user)

// class User {
//   constructor(params) {
//     this.name = params.name;
//     this.email = params.email;
//   }

//   getEmail() {
//     return this.email;
//   }

//   changeEmail(newEmail) {
//     this.email = newEmail;
//   }
// }

// const mango = new User({ 
// 	name: "Mango", 
// 	email: "mango@mail.com" 
// });

// console.log(mango.getEmail());  // “mango@mail.com”
// mango.changeEmail("poly@gmail.com")
// console.log(mango.getEmail());

// class User { // !SECTION оголошення класу User
//   constructor(params) {
//     this.name = params.name;
//     this.email = params.email;
//     this.age = params.age;
//     this.isActive = params.isActive;
//   }
// }

// const mango = new User({  //!SECTION створення екземпляра класу User
//   name: "Mango",
//   email: "mango@gmail.com",
//   age: 24,
//   isActive: true,
// })
// console.log(mango)

// ================================ це схема створення об'єктів через класи ================================

// Клас Car
//    |
//    | створює
//    ↓
// Екземпляр bmw
//    |
//    | через __proto__
//    ↓
// Car.prototype (тут лежать методи)

// =========================================================================================================

// class Users {
//   #email;

//   getEmail() {
//     return this.#email;
//   }

//   changeEmail(newEmail) {
//     this.#email = newEmail;
//   }
// }
//   const firstUser = new Users({
//     name: "Mango",
//     email: "mango@gmail.com",
//   })
//   console.log(firstUser.getEmail()); // 
//   firstUser.changeEmail("Poly@gmail.com")
//   console.log(firstUser.getEmail()); //


// ✅ Інкапсуляція (Encapsulation)

// Інкапсуляція — це принцип ООП (об’єктно-орієнтованого програмування), який означає:

// Приховати внутрішні дані об’єкта і давати доступ до них тільки через спеціальні методи.

// class UsersEmail {
//   #email;

//   constructor(email) {
//     this.#email = email;
//   }

//   getEmail() {
//     return this.#email;
// }
//   changeEmail(newEmail) {
//     if(this.validateEmail(newEmail)) {
//       return this.#email = newEmail;
//     } else {
//       console.log("Error! Wrong email format!")
//     }
//   }

//   validateEmail(email) {
//     return email.includes("@");
//   }

// }

//   const m = new UsersEmail({
//     email: 'mango@mail.com',
//   })

//   console.log(m.getEmail()); //
//   m.changeEmail('new@mail.com');

//   console.log(m.getEmail()); //
//   m.changeEmail('invalidEmail.com'); // Error! Wrong email format!

// class Car {
//   static maxPrice = 50000;
//   #price;

//   constructor(params) {
//     this.#price = params.price;
//   }

//   get price() {
//     return this.#price;
//   }

//   set price(newPrice) {
//     if(newPrice <= Car.maxPrice) {
//       this.#price = newPrice;
//     } else {
//       console.log("");
//     }
//   }
// }

// const audi = new Car({ price: 35000 });
// console.log(audi.price); // 35000

// audi.price = 49000;
// console.log(audi.price); // 49000

// audi.price = 51000;
// console.log(audi.price); // 49000

// class User {
//   static #takenEmails = [];

//   static isEmailTaken(email) {
//     return User.#takenEmails.includes(email);
//   }

//   #email;

//   constructor(params) {
//     this.#email = params.email;
//     User.#takenEmails.push(params.email);
//   }
// }

// const mango = new User({ email: "mango@mail.com" });

// console.log(User.isEmailTaken("poly@mail.com")); // false
// console.log(User.isEmailTaken("mango@mail.com")); // true

// class Car {
//   static checkPrice(price) {
//     if (price > Car.#maxPrice) {
//       return "Error! Price exceeds the maximum";
//     } else {
//       return "Success! Price is within acceptable limits";
//     }
//   }
//   static #maxPrice = 50000;

//   constructor(params) {
//     this.price = params.price;
//   }
// }

// const audi = new Car({ price: 36000 });
// const bmw = new Car({ price: 64000 });

// console.log(Car.checkPrice(audi.price)); // "Success! Price is within acceptable limits"
// console.log(Car.checkPrice(bmw.price)); // "Error! Price exceeds the maximum"

// class User {
//   #email;

//   constructor(email) {
//     this.#email = email;
//   }

//   get email() {
//     return this.#email;
//   }

//   set email(newEmail) {
//     this.#email = newEmail;
//   }
// }

// class ContentEditor extends User {
// 	// Тіло класу ContentEditor
// }

// const editor = new ContentEditor("mango@mail.com");
// console.log(editor); // { #email: "mango@mail.com" }
// console.log(editor.email); // "mango@mail.com"

// class User {
//   constructor(email) {
//     this.email = email;
//   }

//   get email() {
//     return this.email;
//   }

//   set email(newEmail) {
//     this.email = newEmail;
//   }
// }
// class Admin extends User {
//   role = {BASIC: "basic", SUPERUSER: "superuser"}
// }


// Уявімо, що вище є оголошення класу User

// class ContentEditor extends User {
//   constructor(params) {
//     super(params.email);
//     this.posts = params.posts;
//   }

//   addPost(post) {
//     this.posts.push(post);
//   }
// }

// const editor = new ContentEditor({ 
// 	email: "mango@mail.com", 
// 	posts: [] 
// });

// console.log(editor); // { #email: "mango@mail.com", posts: [], addPost: f }

// editor.addPost("post-1");
// editor.addPost("post-2");
// console.log(editor.posts); // ['post-1', 'post-2']

// class User {
//   email;

//   constructor(email) {
//     this.email = email;
//   }

//   get email() {
//     return this.email;
//   }

//   set email(newEmail) {
//     this.email = newEmail;
//   }
// }
// class Admin extends User {
  
//   blacklistedEmails = [];

//   blacklist(email) {
//     this.email.push(email);
//   }
  
//   static role = {
//     BASIC: "basic",
//     SUPERUSER: "superuser",
//   };

//   constructor(params) {
//     super(params.email);
//     this.access = params.access;
//   }
// }

// const mango = new Admin({
//   email: "mango@mail.com",
//   access: Admin.role.SUPERUSER,
// });

// console.log(mango.email); // "mango@mail.com"
// console.log(mango.access); // "superuser"

// mango.blacklist("poly@mail.com");
// console.log(mango.blacklistedEmails); // ["poly@mail.com"]
// console.log(mango.isBlacklisted("mango@mail.com")); // false
// console.log(mango.isBlacklisted("poly@mail.com")); // true

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
// };

// const accessType = book.isPublic ? "pulbic" : "private";
// const message = `Book ${book.title} by author ${book.author} with rating ${book.rating} is in ${accessType} access!`;
// console.log(message); // Book The Last Kingdom by author Bernard Cornwell with rating 8.38 is in pulbic access!

// const book = {
//   title: "The Last Kingdom",
//   author: "Bernard Cornwell",
//   genres: ["historical prose", "adventure"],
//   isPublic: true,
//   rating: 8.38,
// };

// // Деструктуризуємо
// const { title, author, isPublic, rating } = book;

// // Використовуємо
// const accessType = isPublic ? "pulbic" : "private";
// const message = `Book ${title} by author ${author} with rating ${rating} is in ${accessType} access!`;
// console.log(message); // Book The Last Kingdom by author Bernard Cornwell with rating 8.38 is in pulbic access!

// const books = [
//   {
//     title: "The Last Kingdom",
//     author: "Bernard Cornwell",
//     rating: 8.38,
//   },
//   {
//     title: "Beside Still Waters",
//     author: "Robert Sheckley",
//     rating: 8.51,
//   },
// ];

// for (const book of books) {
//   console.log(book.title);
//   console.log(book.author);
//   console.log(book.rating);
// }
