const productListContainer = document.querySelector(".product_list_container");
const productUrl = "https://kea-alt-del.dk/t7/api/products";
getData();
function getData() {
  console.log("getData ....");
  fetch(productUrl).then((res) => res.json().then((data) => showProducts(data)));
}

function showProducts(products) {
  console.log("products", products);
  products.forEach((product) => {
    console.log("")
  }
  productListContainer.innerHTML = "";
  productListContainer.forEach((products) => {
    productListContainer.innerHTML += `<article class="product_card">
                <div>
                    <img src="https://kea-alt-del.dk/t7/images/webp/640/1570.webp"
                        alt="Sahara Team India Fanwear Round Neck Jersey">
                </div>
                <h2>Black Top Armless Sport Top Woman</h2>
                <p class="brand">Tshirts | Nike</p>
                <p class="price">DKK 1595,-</p>
                <a href="produkt.html">Read More</a>
            </article>`;
  });
}
