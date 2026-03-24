import sardis from "./sardis.jpg";

export function retHomePage() {
  let div = document.createElement("div");
  div.classList.add("home");

  let h = document.createElement("h1");
  h.textContent = "VALHALLA";

  let img = document.createElement("div");
  img.style.backgroundImage = `url(${sardis})`;
  img.textContent = "credit: Emil Doepler";

  let p = document.createElement("p");
  p.textContent = "Dine at Odin's Table - A Legendary Einherjar-nity";

  div.append(h, img, p);
  return div;
}
