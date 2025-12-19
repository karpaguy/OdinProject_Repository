import { load_aboutPage, load_homePage, load_menuPage } from './page-loader';

const btnHome = document.querySelector("#home");
const btnMenu = document.querySelector("#menu");
const btnAbout = document.querySelector("#about");

const divContent = document.querySelector(".content");
divContent.append(load_homePage());

function tabClear() {
    divContent.innerHTML != "" ? divContent.innerHTML = "" : false;
}

btnHome.addEventListener("click", () => {
    tabClear();
    divContent.append(load_homePage());
})

btnMenu.addEventListener("click", () => {
    tabClear();
    divContent.append(load_menuPage());
})

btnAbout.addEventListener("click", () => {
    tabClear();
    divContent.append(load_aboutPage());
})
