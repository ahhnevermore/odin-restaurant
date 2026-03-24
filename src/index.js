import { retHomePage } from "./home.js";
import { retMenuPage } from "./menu.js";
import { retAboutPage } from "./about.js";
import "./style.css";
console.log("ALERT ALERT");

const buttons = [
  { btn: document.querySelector("#home-btn"), page: "home" },
  { btn: document.querySelector("#menu-btn"), page: "menu" },
  { btn: document.querySelector("#about-btn"), page: "about" },
];

buttons.forEach((b) => {
  b.btn.addEventListener("click", () => {
    switchPage(b.page);

    buttons.forEach((c) => {
      c.btn.classList.toggle("active", c.page === b.page);
    });
  });
});

buttons[0].btn.click();

function switchPage(page) {
  let content = document.querySelector("#content");
  let fun;
  switch (page) {
    case "menu":
      {
        fun = retMenuPage;
      }
      break;
    case "about":
      {
        fun = retAboutPage;
      }
      break;
    case "home":
      {
        fun = retHomePage;
      }
      break;
  }
  content.replaceChildren(fun());
}
