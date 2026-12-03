// swiper, just following docs and adding settisn for fun
const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },

  // per view
  slidesPerView: 3,

  effect: 'coverflow',
  coverflowEffect: {
    rotate: 30,
    slideShadows: false,
  },
  mousewheel: {
    invert: true,
  }
});

// calling the tootltip, follows mouse
$(function () {
  $(document).tooltip({
    track: true
  });
});


// api stuff
// stores returned data
let volumesCollection = null;
// grab & display
$.get("volumes.json", function (data) {
  // displays results, to console too to check if working
  displayVolumes(data);
  console.log(data);
  // response added to global variable
  volumesCollection = data;
}, "json").fail(function () {
  // clear out whatevers in there and then say there was an error
  $("#volSec").empty();
  $("#volSec").append("<p>There was an error with the API</p>");
});

// the function that actually adds content to page
function displayVolumes(data) {
  // empty it out just in case
  $("#volSec").empty();
  // base that will contain all the built out data, even to display at end
  let string = "";
  // loops through to create however many entries until data is run out
  for (let volume of data) {
    string +=
      `
    <article class="volume">
      <div class="info">
          <h3>${volume.title}</h3>
          <p class="secondary">${volume.release}</p>
          <p>${volume.summary}</p>
          <a href="#">Purchase</a>
      </div>
      <img src="${volume.cover}" alt="${volume.alt}">
  </article>
    `
  }
  // final adding
  $("#volSec").html(string);
}


// episodes now, the same as above 
let episodesCollection = null;

$.get("episodes.json", function (data) {

  displayEpisodes(data);
  console.log(data);

  episodesCollection = data;
}, "json").fail(function () {
  $("#epiSec").empty();
  $("#epiSec").append("<p>There was an error with the API</p>");
});

function displayEpisodes(data) {

  $("#epiSec").empty();

  let string = "";

  for (let episode of data) {
    string +=
      `
      <article class="episode">
          <div class="info">
              <h3>${episode.epnumber}</h3>
              <p class="secondary">${episode.title}</p>
          </div>
          <img src="${episode.cover}" alt="${episode.alt}">
      </article>
    `
  }
  $("#epiSec").html(string);
}

// the theme switcher. ouuuuhhhhg this is why this assigment is late yuck

/* The theme and colors
    :root {
    --font-family: 'Agave Pro';
    --background: ;

    // /* base */
// --accent: var(--gold);
// --text: var(--black);
// --main: var(--off-white);
// --article: var(--brighter-off-white);
// --shadow: var(--gray);

// /* light mode */
// --gold: #d49520;
// --gray: #3e3e3e;
// --black: #000;
// --off-white: #FDFAF3;
// --brighter-off-white: #F9F9F9;

// /* dark mode */
// --lighter-black: #0A0A0A;
// */

// this function should be exported as part of this module
function updateTheme() {

  // get the root element (usually the HTML tag in the file)



  // let activethemebutton = document.getElementById("themeToggle");

  // // update root variables to theme colors
  $(":root").css("--text", "var(--off-white)");
  $(":root").css("--main", "var(--black");
  $(":root").css("--article", "var(--gray)");

  $("#logo").attr("src", "images/logo_yoko_invert.png");
  $("#bigboy").attr("src", "images/Chapter_001_Cover.png");
  $("#deco").attr("src", "images/Chapter_014_Cover.jpeg.jpeg");

  $("#coco").attr("src", "images/characters/Volume_01_Coco_Illustration.jpg");
  $("#aggot").attr("src", "images/characters/Volume_01_Agott_Illustration.jpg");
  $("#tetia").attr("src", "images/characters/Volume_01_Tetia_Illustration.jpg");
  $("#riche").attr("src", "images/characters/Volume_01_Richeh_Illustration.jpg");
  $("#qifrey").attr("src", "images/characters/Volume_02_Qifrey_Illustration.jpg");
  $("#olruggio").attr("src", "images/characters/Volume_02_Olruggio_Illustration.jpg");








  // if (localStorage.getItem("activetheme")) {
  //     activethemebutton.value = localStorage.getItem("activetheme")
  // }

  // if (localStorage.getItem("activetheme") = "light") {
  //     activethemebutton.val("light");
  //     // update root variables to theme colors
  //     root.style.setProperty("--text", "var(--black)");
  //     root.style.setProperty("--main", "var(--off-white");
  //     root.style.setProperty("--article", "var(--brighter-off-white)");

  //     $("#logo").attr("src", "images/logo_yoko.png");
  // } else {
  //     activethemebutton.val("dark");
  //     // update root variables to theme colors
  //     root.style.setProperty("--text", "var(--off-white)");
  //     root.style.setProperty("--main", "var(--black");
  //     root.style.setProperty("--article", "var(--gray)");

  //     $("#logo").attr("src", "images/logo_yoko_invert.png");
  //     // make separate functions for light/dark mode, on page load, check separate variables
  // }

};
















// handler attatch for theme button
$("#themeToggle").on("click", updateTheme)
