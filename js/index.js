import { renderNavbar } from "./header.js";
document.getElementById("navbar").innerHTML = renderNavbar();


const URL = "http://localhost:3000/products";

const products = document.getElementById("products");
const searchInput = document.getElementById("search");
const sortInput = document.getElementById("sort");

const descState = {};
async function loadProducts() {
  let res = await fetch(URL);

  let data = await res.json();

  let search = searchInput.value.toLowerCase();
  let sort = sortInput.value;

  // Search
  if (search) {
    data = data.filter((product) =>
      product.title.toLowerCase().includes(search),
    );
  }

  // Sort
  if (sort) {
    data.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
  }

  render(data);
}

function renderDescription(p) {
  const isOpen = descState[p.id] || false;

  const words = p.description.split(" ");

  if (words.length <= 3) {
    return p.description;
  }

  if (!isOpen) {
    const shortText = words.slice(0, 3).join(" ");

    return `
      ${shortText}
      <span class="text-blue-500 cursor-pointer"
            onclick="toggleDesc(${p.id})">
        ...
      </span>
    `;
  }

  return `
    ${p.description}
    <span class="text-blue-500 cursor-pointer"
          onclick="toggleDesc(${p.id})">
      show less
    </span>
  `;
}

function toggleDesc(id) {
  descState[id] = !descState[id];
  loadProducts(); // re-render
}

function render(data) {
  products.innerHTML = data
    .map(
      (p) => `
      <div class="bg-white shadow rounded p-5">
        <h2>${p.title?.toUpperCase()}</h2>
        <img src="${!p.thumbnail ? "https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/155559-phones-news-iphone-face-id-will-soon-work-with-masks-but-only-if-you-re-wearing-an-apple-watch-image2-wzul75y31t.jpg?w=1600&h=900&fit=crop" : p.thumbnail}" />
        <p>${p.price} EGP</p>
        <p>${p.category}</p>
         <p class="text-gray-600">
        ${renderDescription(p)}
      </p>
        <div class="flex gap-2 mt-4">
          <a href="./details.html?id=${p.id}"
             class="bg-blue-500 text-white px-3 py-1">
             View
          </a>

          <a href="./edit.html?id=${p.id}"
             class="bg-yellow-500 px-3 py-1">
             Edit
          </a>

          <button
            onclick="removeProduct(${p.id})"
            class="bg-red-500 text-white px-3 py-1">
            Delete
          </button>
        </div>
      </div>
      `,
    )
    .join(""); //? map return an array and here we need a string
}

async function removeProduct(id) {
  await fetch(`${URL}/${id}`, {
    method: "DELETE",
  });

  loadProducts();
}

searchInput.addEventListener("input", loadProducts);
sortInput.addEventListener("change", loadProducts);
loadProducts();

