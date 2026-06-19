import Fatlleta from './images/Fatlleta.jpg';

const menuPage = document.createElement("div");
menuPage.textContent = "Our menu includes the following:"
const menuList = document.createElement("ul");
const pizzaItem = document.createElement("li");
pizzaItem.textContent = "Pizza";
const burritoItem = document.createElement("li");
burritoItem.textContent = "Burrito";
const calzoneItem = document.createElement("li");
calzoneItem.textContent = "Calzone";
const enchiladaItem = document.createElement("li");
enchiladaItem.textContent = "Enchilada";

menuList.appendChild(pizzaItem);
menuList.appendChild(burritoItem);
menuList.appendChild(calzoneItem);
menuList.appendChild(enchiladaItem);

menuPage.style.backgroundImage = `url(${Fatlleta})`;
menuPage.style.minHeight = "100vh";
menuPage.appendChild(menuList);

export { menuPage };