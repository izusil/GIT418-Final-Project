"use strict"

// okay, so, sometimes on page load there'll be a randomly injected word at the bottom, below the footer??? i don't know what that's about and what shows up isn't consistant, either. so. um. okay??? i guess that might as well happen?????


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
// shows up when hovering over character images and the purchase button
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
          <a href="#" title="This just links back to top">Purchase</a>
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
// a variable to allow the button to toggle
let currentTheme = "light";
// checking if there's a local variable and changing depending on it
if(localStorage.getItem("theme")){
  // im thinking this is unneccesary cause the site loads light on default anyway but let's just be sure
  if(localStorage.getItem("theme") == "light"){
    updatetoLight();
  }else{
    updatetoDark();
  }
}
// the function that decides which theme updater to call and also sets what the current theme is and sets the local variables
function updateTheme() {

  if(currentTheme == "light"){
    updatetoDark();
    currentTheme = "dark";
    localStorage.setItem("theme", "dark");
  }else{
    updatetoLight();
    currentTheme = "light";
    localStorage.setItem("theme", "light");
  }

};


// the following two are the functions that actually change the colors and images
  function updatetoDark(){
  $(":root").css("--text", "var(--off-white)");
  $(":root").css("--main", "var(--black");
  $(":root").css("--article", "var(--gray)");

  $("#logo").attr("src", "images/logo_yoko_invert.png");
  $("#bigboy").attr("src", "images/Chapter_001_Cover.png");
  $("#deco").attr("src", "images/Chapter_014_Cover.jpeg.jpeg");
  $("#deco").attr("alt", "A black-and-white illustration of Qifrey standing in the plains. Mountains and clouds are seen in the distance.");

  $("#coco").attr("src", "images/characters/Volume_01_Coco_Illustration.jpg");
  $("#aggot").attr("src", "images/characters/Volume_01_Agott_Illustration.jpg");
  $("#tetia").attr("src", "images/characters/Volume_01_Tetia_Illustration.jpg");
  $("#riche").attr("src", "images/characters/Volume_01_Richeh_Illustration.jpg");
  $("#qifrey").attr("src", "images/characters/Volume_02_Qifrey_Illustration.jpg");
  $("#olruggio").attr("src", "images/characters/Volume_02_Olruggio_Illustration.jpg");
}

  function updatetoLight(){
  $(":root").css("--text", "var(--black)");
  $(":root").css("--main", "var(--off-white");
  $(":root").css("--article", "var(--brighter-off-white)");

  $("#logo").attr("src", "images/logo_yoko.png");
  $("#bigboy").attr("src", "images/Anime-Key-Visual-2.png");
  $("#deco").attr("src", "images/Anime_Background.jpg");
  $("#deco").attr("alt", "An illustration of a small, medival-inspired village at sunset.");

  $("#coco").attr("src", "images/characters/Anime_Profile_Coco.png");
  $("#aggot").attr("src", "images/characters/Anime_Profile_Agott.png");
  $("#tetia").attr("src", "images/characters/Anime_Profile_Tetia.png");
  $("#riche").attr("src", "images/characters/Anime_Profile_Richeh.png");
  $("#qifrey").attr("src", "images/characters/Anime_Profile_Qifrey.png");
  $("#olruggio").attr("src", "images/characters/Anime_Profile_Olruggio.png");
}










// handler attatch for theme button
$("#themeToggle").on("click", updateTheme);
