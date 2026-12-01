// importing moduies
import {createCarousel} from "./modules/carousel.js";
import {updateTheme} from "./modules/theme-switch.js";

// create the carousel 
createCarousel("carousel");

// handler attatch for theme button
document.getElementById("themeToggle").addEventListener("click", updateTheme);