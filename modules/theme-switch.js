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
export function updateTheme(e) {

    // get the root element (usually the HTML tag in the file)
    let root = document.documentElement;



    let activethemebutton = document.getElementById("themeToggle");

    if (localStorage.getItem("activetheme")) {
        activethemebutton.value = localStorage.getItem("activetheme")
    }

    if (localStorage.getItem("activetheme") = "light") {
        activethemebutton.val("light");
        // update root variables to theme colors
        root.style.setProperty("--text", "var(--black)");
        root.style.setProperty("--main", "var(--off-white");
        root.style.setProperty("--article", "var(--brighter-off-white)");

        $("#logo").attr("src", "images/logo_yoko.png");
    } else {
        activethemebutton.val("dark");
        // update root variables to theme colors
        root.style.setProperty("--text", "var(--off-white)");
        root.style.setProperty("--main", "var(--black");
        root.style.setProperty("--article", "var(--gray)");

        $("#logo").attr("src", "images/logo_yoko_invert.png");
        // make separate functions for light/dark mode, on page load, check separate variables
    }

}