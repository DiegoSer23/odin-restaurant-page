import Fatlleta from './images/Fatlleta.jpg';

const homePage = document.createElement("div");
const header = document.createElement("h2");

header.textContent = "Welcome to Fatlleta's pizza!";

homePage.textContent = `Here at Fatlleta's pizza we have the best pizzas, certified by Fatlleta\nCheese, Pepperoni, Spaghetti, Bacon\n`;

homePage.style.backgroundImage = `url(${Fatlleta})`;
homePage.style.minHeight = "100vh";
homePage.style.backgroundPosition = "center";
homePage.appendChild(header);

export { homePage };