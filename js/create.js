import { renderNavbar } from "./header.js";
document.getElementById("navbar").innerHTML = renderNavbar();

const URL = "http://localhost:3000/products";

async function add() {
  let product = {
    title: title.value,
    price: Number(price.value),
    category: category.value,
  };
  await fetch(
    URL,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    },
  );
  location.href = "../src/index.html";
}
