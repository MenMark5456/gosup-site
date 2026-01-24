// MENU
const buttons = document.querySelectorAll(".menu__btn");
const tabs = document.querySelectorAll(".tab");
const clickSound = document.getElementById("clickSound");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    clickSound.play();
    const tabId = btn.getAttribute("data-tab");

    tabs.forEach(t => t.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
  });
});

// Show home by default
document.getElementById("home").classList.add("active");
