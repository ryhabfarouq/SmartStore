import { renderNavbar } from "./header.js";
document.getElementById("navbar").innerHTML = renderNavbar();

const URL = "http://localhost:3000/products";
const id = new URLSearchParams(location.search).get("id");

async function load() {
  let res = await fetch(`${URL}/${id}`);
  let data = await res.json();
  title.value = data.title;
  price.value = data.price;
  category.value = data.category;
}

async function update() {
  let body = {
    title: title.value,
    price: Number(price.value),
    category: category.value,
  };
  await fetch(
    `${URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );
  location.href = "../src/index.html";
}
load();
