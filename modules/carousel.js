// taken from class example
// this file includes the functionality needed to create a carousel on a page by passing in the ID of the container the slides are in on the page
// The container should also have a sub-container with three buttons:
	// play/pause: ID = "play"
	// previous slide ID = "prev"
	// next slide ID = "next"
// The slides/images after the first one should have the hidden class added to them so only one shows at a time

// this function should be exported as part of this module
// change to the slick carousel
export function createCarousel(id){
	// grab the slides
	let slides = document.querySelectorAll(`#${id} img`);

	// grab the three buttons
	let prev = document.getElementById("prev");
	let next = document.getElementById("next");
	let play = document.getElementById("play");

	// the play & pause SVGs to swap out
	let playSvg = document.getElementById("play-svg");
	let pauseSvg = document.getElementById("pause-svg");

	// represents the current slide
	let currentIndex = 0;

	// used to hold the interval identifier for the slides when playing so we can cancel it later
	let intervalId = 0;

	next.addEventListener("click", function(){
		if(currentIndex == slides.length - 1){
			currentIndex = 0;
		}else{
			currentIndex++;
		}
		for(let i = 0; i < slides.length; i++){
			if(i == currentIndex){
				slides[i].classList.remove("hidden");
			}else{
				slides[i].classList.add("hidden");
			}
		}
	});

	prev.addEventListener("click", function(){
		if(currentIndex == 0){
			currentIndex = slides.length - 1;
		}else{
			currentIndex--;
		}
		for(let i = 0; i< slides.length; i++){
			if(i == currentIndex){
				slides[i].classList.remove("hidden");
			}else{
				slides[i].classList.add("hidden");
			}
		}
	});
	
	play.addEventListener("click", function(){
		// if the slideshow is paused, let's play it
		if(play.ariaLabel == "Play Carousel"){
			playSvg.classList.add("hidden");
			pauseSvg.classList.remove("hidden");
			play.ariaLabel = "Pause Carousel";
			intervalId = setInterval(function(){
				if(currentIndex == slides.length - 1){
					currentIndex = 0;
				}else{
					currentIndex++;
				}
				
				for(let i = 0; i < slides.length; i++){
					if(i == currentIndex){
						slides[i].classList.remove("hidden");
					}else{
						slides[i].classList.add("hidden");
					}
				}
			}, 3500);
		}else{
			// pause the slideshow
			clearInterval(intervalId);
			play.ariaLabel = "Play Carousel";
			playSvg.classList.remove("hidden");
			pauseSvg.classList.add("hidden");
		}
	});
}