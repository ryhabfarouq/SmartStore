import { renderNavbar } from "./header.js";
document.getElementById("navbar").innerHTML = renderNavbar();
const URL = "http://localhost:3000/products";

async function load() {
  let id = new URLSearchParams(location.search).get("id");
  let res = await fetch(`${URL}/${id}`);
  let data = await res.json();
  product.innerHTML = `
<div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
  <div class="max-w-lg w-full bg-white rounded-3xl shadow-xl overflow-hidden">
    <img
      src="${data.thumbnail}"
      alt="${data.title}"
      class="w-full h-80 object-cover"
    />
    <div class="p-8">
      <span
        class="inline-block bg-blue-100 text-blue-700
        px-3 py-1 rounded-full text-sm mb-4"
      >
        ${data.category}
      </span>
      <h1 class="text-3xl font-bold text-gray-800 mb-4">
        ${data.title}
      </h1>
      <p class="text-2xl font-semibold text-green-600 mb-6">
        ${data.price} EGP
      </p>
      <button
        onclick="history.back()"
        class="w-full bg-blue-600 text-white
        py-3 rounded-xl
        hover:bg-blue-700
        transition"
      >
        Back
      </button>
    </div>
  </div>
</div>

`;
}
load();
