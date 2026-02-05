const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const gifDiv = document.getElementById("gif");
noButton.addEventListener("mouseover", () => {
const x = Math.random() * (window.innerWidth - 100);
const y = Math.random() * (window.innerHeight - 50);
noButton.style.left = x + "px";
noButton.style.top = y + "px";
});
yesButton.addEventListener("click", () => {
gifDiv.style.display = "block";
});