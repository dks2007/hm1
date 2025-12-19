// const sing = document.querySelector("#single");
// const handlClick = () => {
//     console.log("click event listener callback");
// };

// sing.addEventListener("click",handlClick);

// const mult = document.querySelector("#multiple");
// const firstCallback = () => {
//     console.log("Fist");
// };

// const secondCallback = () => {
//     console.log("second");
// };

// const thirdCallback = () => {
//     console.log("third");
// };

// mult.addEventListener("click",firstCallback);
// mult.addEventListener("click",secondCallback);
// mult.addEventListener("click",thirdCallback);

// const addListBtn = document.querySelector("#addBtn");
// const removeListBtn = document.querySelector("#remBtn");
// const clickBtn = document.querySelector("#clickBtn");

// const makeAddList = () => {
//     console.log("зворотний виклик слухача події кліка");
// }

// addListBtn.addEventListener("click", () => {
//     clickBtn.addEventListener("click", makeAddList);
//     console.log("До btn додано слухач події клікання")
// });

// removeListBtn.addEventListener("click", () => {
//     clickBtn.removeEventListener("click", makeAddList);
//     console.log("слухач події кліка був видалений з btn");
// });

// const btnH = document.querySelector(".btnTarg");

// const handClick = event => {
//     console.log("event: ", event);
//     console.log("event type :", event.type);
//     console.log("currentTarget: ", event.currentTarget)
//     console.log("target",event.target )
// }

// btnH.addEventListener("click", handClick);

// document.addEventListener("keydown", event => {
//   console.log("key: ", event.key);
//   console.log("code: ", event.code);
// });


// const registerForm = document.querySelector(".form");
// registerForm.addEventListener("submit", handlSubmit);

// function handlSubmit(event) {
//     event.preventDefault(); //!SECTION preveretDefault() - щоб сторінка не перезавантажувалась
//     const form = event.target;
//     const login = form.elements.login.value;
//     const password = form.elements.password.value;

//     if (login === "" || password === "") {
//         return console.log("Please fill in all the fields!");
//     }

//     console.log(`login: ${login}, password: ${password}`);
//     form.reset();
// }