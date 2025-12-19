// const parent = document.querySelector("#parent");
// const child = document.querySelector("#child");
// const descendant = document.querySelector("#descendant");

// parent.addEventListener("click", () => {
//     alert("parent");
// });

// child.addEventListener("click", () => {
//     alert("child");
// });

// descendant.addEventListener("click", (event) => {
//     event.stopPropagation(); // зупиняє поширення події вгору
//     alert("descendant");
// });

// const parg = document.querySelector(".class-parg");
// console.log(parg.textContent);
// parg.textContent = "Новий текст параграфа!";
// console.log(parg.textContent);

// const link = document.querySelector(".link");
// console.log(link.classList);

// const button = document.querySelector(".btn");
// button.classList.add("btn-primary", "btn-large");
// button.classList.remove("btn-large");
// button.classList.toggle("btn-active");
// console.log(button.classList.contains("btn-primary"));

// const button = document.querySelector(".btn");
// button.addEventListener("click", (event) => {
//     event.target.style.backgroundColor = "red"; //NOTE - target - це той елемент на якому сталася подія
// });

// const images = document.querySelectorAll(".cat-img");
// console.log(images[0].attributes);
// console.log(images[0].hasAttribute("src"));
// console.log(images[0].hasAttribute("href"));

// console.log(images[0].getAttribute("alt"));
// images[0].setAttribute("alt", "Funny Cat");
// console.log(images[0].getAttribute("alt"));

// images[0].removeAttribute("alt");
// console.log(images[0].getAttribute("alt"));

// const book = {
//   title: "The Last Kingdom",
//   coverImage:
//     "https://images-na.ssl-images-amazon.com/images/I/51b5YG6Y1rL.jpg",
// };

// const {
//   title,
//   coverImage: bookCoverImage = "https://via.placeholder.com/640/480",
// } = book;

// console.log(title); // "The Last Kingdom"
// console.log(bookCoverImage); // "https://images-na.ssl-images-amazon.com/images/I/51b5YG6Y1rL.jpg"

// const button = document.querySelector(".btn");

// button.style.backgroundColor = "teal";
// button.style.fontSize = "24px";
// button.style.textAlign = "center";

// console.log(button.style);

//=======================================


// const image = document.querySelector(".image");
// console.log(image.hasAttribute("src")); // true
// console.log(image.hasAttribute("href")); // false

// console.log(image.getAttribute("alt")); // "Rocks and waterfall"

// image.setAttribute("alt", "Amazing nature");
// console.log(image.getAttribute("alt")); // Amazing nature

// image.removeAttribute("alt");
// console.log(image.hasAttribute("alt")); // false

// const saveBtn = document.querySelector('button[data-action="save"]');
// console.log(saveBtn.dataset.action);

// const closeBtn = document.querySelector('button[data-action="close"]');
// console.log(closeBtn.dataset.action);

// saveBtn.dataset.action = "update";

// // Додаємо новий data-атрибут data-role
// saveBtn.dataset.role = "admin";

// // Перевіримо нові значення
// console.log(saveBtn.dataset.action); // "update"
// console.log(saveBtn.dataset.role); // "admin"

//==============================================================================
// const heading = document.createElement("h1");
// heading.classList.add("title");
// heading.textContent = "This is heading";
// console.log(heading);

// const image = document.createElement("img");
// image.src = "https://picsum.photos/id/11/320/240";
// image.alt = "Nature";
// console.log(image); // <img src="https://picsum.photos/id/11/320/240" alt="Nature" />

// const list = document.querySelector(".usernames");

// const lastItem = document.createElement("li");
// lastItem.textContent = "niga";
// list.append(lastItem);

// const firstItem = document.createElement("li");
// firstItem.textContent = "whitePeople";
// list.prepend(firstItem);

// const remText = document.querySelector(".text");
// remText.remove();

// const article = document.querySelector(".article");
// console.log(article.innerHTML);

// const title = document.querySelector(".article .title");
// title.innerHTML = 'New and <span class="accent">improved</span> title';

// const text = document.querySelector(".article .text");
// console.log(text.innerHTML);

// const link = document.querySelector(".article .link");
// console.log(link.innerHTML);

const list = document.querySelector(".list");

const newTechnologies = ["React", "TypeScript", "Node.js"];
const markup = newTechnologies
  .map((technology) => `<li class="list-item new">${technology}</li>`)
  .join("");

list.insertAdjacentHTML("beforeend", markup);
list.insertAdjacentHTML("beforebegin", "<h2>Popular technologies</h2>");

