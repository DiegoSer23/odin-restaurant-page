import { homePage } from "./homepage.js"; 
import { menuPage } from "./menu.js";
import { aboutPage } from "./about.js";

const contentDiv = document.getElementById("content");
const homeButton = document.getElementById("home");
homeButton.addEventListener('click', (event) => {
    contentDiv.textContent = "";
    contentDiv.appendChild(homePage);
});
const menuButton = document.getElementById("Menu");
menuButton.addEventListener('click', (event) => {
    contentDiv.textContent = "";
    contentDiv.appendChild(menuPage);
});
const aboutButton = document.getElementById("About");
aboutButton.addEventListener('click', (event) => {
    contentDiv.textContent = "";
    contentDiv.appendChild(aboutPage);
});

