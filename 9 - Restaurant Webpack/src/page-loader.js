import restauranteImg from "./borrao-restaurante.jpg"
import "./styles.css"

function load_homePage() {
    const container = document.createElement("section");

    const restaurantImg = document.createElement("img");
    restaurantImg.src = restauranteImg;
    restaurantImg.alt = "Restaurante com diversas mesas e cadeiras para grupos de até seis pessoas.";

    const pageTitle = document.createElement("h2");
    pageTitle.innerText = "O Restaurãn";

    const pageContent = document.createElement("p");
    pageContent.innerText = "Um restaurante muito incrível para almoçar ou jantar com toda a sua família e amigos. Estamos abertos durante a semana inteira das 12:00 até 20:00, servindo deliciosos pratos tradicionais brasileiros";

    container.append(restaurantImg, pageTitle, pageContent);
    return container;
}

function load_menuPage() {
    const container = document.createElement("section");

    const restaurantImg = document.createElement("img");
    restaurantImg.src = restauranteImg;
    restaurantImg.alt = "Restaurante com diversas mesas e cadeiras para grupos de até seis pessoas.";

    const pageTitle = document.createElement("h2");
    pageTitle.innerText = "Menu Saboroso";

    const pageContent = document.createElement("p");
    pageContent.innerText = "Muitas comidas deliciosas para aproveitar! Nham Nham Nham!";

    container.append(restaurantImg, pageTitle, pageContent);
    return container;
}

function load_aboutPage() {
    const container = document.createElement("section");

    const restaurantImg = document.createElement("img");
    restaurantImg.src = restauranteImg;
    restaurantImg.alt = "Restaurante com diversas mesas e cadeiras para grupos de até seis pessoas.";

    const pageTitle = document.createElement("h1");
    pageTitle.innerText = "Sobre Nós";

    const pageContent = document.createElement("p");
    pageContent.innerText = "Somos um restaurante muito sério com ótima qualidade no serviço.";

    container.append(restaurantImg, pageTitle, pageContent);
    return container;
}

export {load_homePage, load_menuPage, load_aboutPage};