console.log("produkt.js loaded...");

const id = new URLSearchParams(window.location.search).get("id");

const productURL = `https://kea-alt-del.dk/t7/api/products/${id}`;
const product_page = document.querySelector(".product_page");

console.log("min url:", productURL);

getData();

function getData() {
  console.log("getData...");
  fetch(productURL)
    .then((res) => res.json())
    .then((data) => show(data));
}

function show(data) {
  console.log("shows data er", data);

  product_page.innerHTML = `
    <div class="product_image">
      <img src="https://kea-alt-del.dk/t7/images/webp/640/${data.id}.webp"
        alt="${data.productdisplayname}">
    </div>
    <div class="product_info">
      <h2>Product Information</h2>
      <p><strong>Model name:</strong> ${data.productdisplayname}</p>
      <p><strong>Color:</strong> ${data.basecolour}</p>
      <p><strong>Inventory number:</strong> ${data.id}</p>
      <h3>${data.brandname}</h3>
      <p>${data.brandbio}</p>
    </div>
    <div class="product_purchase">
      <h2>${data.productdisplayname}</h2>
      <p class="brand">${data.brandname} | ${data.articletype}</p>
      <p class="price">DKK ${data.price},-</p>
      <label for="size">Choose a size</label>
      <select id="size">
        <option>S</option>
        <option>M</option>
        <option>L</option>
        <option>XL</option>
      </select>
      <button>Add to basket</button>
    </div>`;
}
