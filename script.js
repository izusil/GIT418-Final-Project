// importing moduies
import { createCarousel } from "./modules/carousel.js";
// import {updateTheme} from "./modules/theme-switch.js";

// create the carousel 
// createCarousel("carousel");

$(function () {
  $(document).tooltip({
    track: true
  });
});


// api stuff
let volumesCollection = null;

$.get("volumes.json", function (data) {

  displayVolumes(data);
  console.log(data);

  volumesCollection = data;
}, "json").fail(function () {
  $("#volSec").empty();
  $("#volSec").append("<p>There was an error with the API</p>");
});

function displayVolumes(data) {

  $("#volSec").empty();

  let string = "";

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



















// handler attatch for theme button
document.getElementById("themeToggle").addEventListener("click", function () {
  localStorage.setItem("activetheme", activethemebutton.value);
});
