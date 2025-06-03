/* Hiding the element with the ID of 'hidemenu' and the element with the ID of 'fmenubtn'. */

document.getElementById("fmenubtn").style.display = "none";

// Setting a background Image

document.body.style.backgroundImage = "url(images/slider (3).jpeg)";
/**
 * When the user clicks the button with the id of tmenubtn, the element with the id of hidemenu will be
 * displayed, the element with the id of tmenubtn will be hidden, and the element with the id of
 * fmenubtn will be displayed.
 */
function showmenu() {
    if (document.body.offsetWidth < 1500) {
        document.getElementById("hidemenu").style.display = "block";
    }
    else {
        document.getElementById("hidemenu").style.display = "flex";
    }
    document.getElementById("tmenubtn").style.display = "none";
    document.getElementById("fmenubtn").style.display = "block";

}
/**
 * When the user clicks the button with the ID of 'hidemenu', the element with the ID of 'hidemenu'
 * will be hidden, the element with the ID of 'fmenubtn' will be hidden, and the element with the ID of
 * 'tmenubtn' will be displayed.
 */
function hidemenu() {
    document.getElementById("hidemenu").style.display = "none";
    document.getElementById("fmenubtn").style.display = "none";
    document.getElementById("tmenubtn").style.display = "block";
}
/**
 * When the user clicks on a button, hide all the divs, then show the div that corresponds to the
 * button that was clicked.
 * param a - the number of the child you want to show
 */
function showhiden(a) {
    document.getElementById("child2").style.display = "none";
    document.getElementById("child3").style.display = "none";
    document.getElementById("child4").style.display = "none";
    document.getElementById("child5").style.display = "none";
    document.getElementById("child6").style.display = "none";
    document.getElementById("child7").style.display = "none";
    document.getElementById("child8").style.display = "none";


    var b = "child" + String(a)
    document.getElementById(b).style.display = "block";

}
var img = document.body
var slides = ["1", "2", "3", "4", "5", "6", "7", "8"];

var Start = 0;

function slider() {
    if (Start < slides.length) {
        Start = Start + 1;
    }
    else {
        Start = 1;
    }

    document.body.style.backgroundImage = `url(images/slider${slides[Start - 1]}.png)`;

}
setInterval(slider, 3000);
