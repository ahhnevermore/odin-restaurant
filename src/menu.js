import steak from "./steak.jpg";
import mead from "./mead.jpg";

export function retMenuPage() {
  let div = document.createElement("div");
  div.classList.add("menu");

  div.append(
    retMenuItem(
      "Sae Steak",
      "Prime cut from Saehrimnir (Sae-kun), done the way you like by Head Chef Andhrimnir.",
      "0.99kr",
      steak,
    ),
  );

  div.append(
    retMenuItem(
      "Hey Maed",
      "You'll feel as cosy as Heidi in her loft with some mead from our beloved goat Heidrun.",
      "0kr",
      mead,
    ),
  );

  div.append(
    retMenuItem("Odin's Secret", "Served up when the Allfather shows up", "???", ""),
  );

  return div;
}

function retMenuItem(title, blurb, price, imagePath = "") {
  let div = document.createElement("div");
  div.classList.add("menu-item");

  let p = document.createElement("p");
  p.classList.add("menu-title");
  p.textContent = title;

  let p1 = document.createElement("p");
  p1.classList.add("menu-blurb");
  p1.textContent = blurb;

  let p2 = document.createElement("p");
  p2.classList.add("menu-price");
  p2.textContent = price;

  let imgHolder = document.createElement("div");
  imgHolder.classList.add("menu-img-holder");

  if (imagePath) {
    let img = document.createElement("img");
    img.src = imagePath;
    imgHolder.append(img);
  }

  div.append(imgHolder, p, p1, p2);
  return div;
}
