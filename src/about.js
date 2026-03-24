import maps from "./fe7-lyn-maps.png";
export function retAboutPage() {
  let div = document.createElement("div");
  div.classList.add("about");

  let h = document.createElement("h1");
  h.textContent = "FALKEN";

  let img = document.createElement("div");
  img.style.backgroundImage = `url(${maps})`;
  img.textContent = "credit: Intelligent Systems ig";

  let p = document.createElement("a");
  p.href = "mailto:falken@falkenish.com";
  p.textContent = "Contact Me";

  div.append(h, img, p);
  return div;
}
