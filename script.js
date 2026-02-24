/* PREMIUM LOADER FADE OUT */

window.addEventListener("load", function()
{
const loader = document.querySelector(".loader");

setTimeout(() =>
{
loader.style.opacity = "0";
loader.style.transition = "opacity 0.8s ease";

setTimeout(() =>
{
loader.style.display = "none";
}, 800);

}, 1800);

});



/* SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver((entries) =>
{
entries.forEach((entry) =>
{
if(entry.isIntersecting)
{
entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";
}
});
});


const hiddenElements = document.querySelectorAll(
".card, .coach-container, .gallery img, .gallery video, .join, .instagram"
);


hiddenElements.forEach((el) =>
{
el.style.opacity = "0";
el.style.transform = "translateY(40px)";
el.style.transition = "all 0.8s ease";

observer.observe(el);
});



/* NAVBAR BACKGROUND CHANGE ON SCROLL */

window.addEventListener("scroll", function()
{
const navbar = document.querySelector(".navbar");

if(window.scrollY > 50)
{
navbar.style.background = "rgba(0,0,0,0.9)";
}
else
{
navbar.style.background = "rgba(0,0,0,0.6)";
}
});



/* BUTTON CLICK ANIMATION */

const buttons = document.querySelectorAll(".btn, .btn-main, .btn-secondary");

buttons.forEach(button =>
{
button.addEventListener("click", function()
{
button.style.transform = "scale(0.95)";

setTimeout(() =>
{
button.style.transform = "scale(1)";
}, 150);

});
});
