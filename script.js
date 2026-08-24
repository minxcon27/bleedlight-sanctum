const body = document.body;
const enterButton = document.getElementById("enter-button");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const landing = document.getElementById("landing");
const sanctum = document.getElementById("sanctum");

enterButton.addEventListener("click", function () {

    title.textContent = "Welcome, Traveler.";
    subtitle.textContent = "The Sanctum Awaits.";

    enterButton.classList.add("portal-awaken");
    body.classList.add("portal-active");

    setTimeout(function () {

    landing.classList.add("fade-out");

    }, 1500);

    setTimeout(function () {

    landing.style.display = "none";
    sanctum.classList.add("show-sanctum");

    }, 2500);

});