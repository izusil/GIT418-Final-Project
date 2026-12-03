// importing moduies
import {createCarousel} from "./modules/carousel.js";
// import {updateTheme} from "./modules/theme-switch.js";

// create the carousel 
// createCarousel("carousel");

$( function() {
    $( document ).tooltip({
      track: true
    });
  } );


// handler attatch for theme button
document.getElementById("themeToggle").addEventListener("click", function(){
    localStorage.setItem("activetheme", activethemebutton.value);
});
