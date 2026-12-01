// this file will contain the functionality that allows the user to select some theme colors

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
export function updateTheme(e){
		
	// get the root element (usually the HTML tag in the file)
	let root = document.documentElement;
	
		// update root variables to theme colors
		root.style.setProperty("--text", "var(--off-white)");
		root.style.setProperty("--main", "var(--black");
		root.style.setProperty("--article", "var(--gray)");
		// root.style.setProperty("--clr4", "var(--dk-mint)");
		// root.style.setProperty("--clr5", "var(--deep-grn)");

		// update button class for current selected theme
		// buttons[0].classList.add("selected");
	
}