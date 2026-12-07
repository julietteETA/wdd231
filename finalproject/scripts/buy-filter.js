import { products } from "../data/fishes.mjs";

const itemContainer = document.querySelector("#card-item");
const filterButtons = document.querySelectorAll("#filter-menu [data-filter]");

// 1. Display product cards
function displayItems(productList) {
    itemContainer.innerHTML = "";

    if (!productList || productList.length === 0) {
        itemContainer.innerHTML = "<p>No products found in this category.</p>";
        return;
    }

    productList.forEach((product, index) => {
        const itemCard = document.createElement("section");
        itemCard.classList.add("cardItem", `cardItem-${index + 1}`);

        const title = document.createElement("h2");
        title.textContent = product.fishName;

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = product.imageUrl;
        img.alt = product.fishName;
        img.loading = "lazy";
        figure.appendChild(img);

        const price = document.createElement("p");
        price.textContent = product.price;
        price.style.fontWeight = "bolder";
        price.style.fontSize = "24px";

        const description = document.createElement("p");
        description.textContent = product.fishPurchaseType;

        const contact = document.createElement("p");
        contact.textContent = product.fishCode;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Learn More";
        button.style.color = "rgb(9, 3, 17)";
        button.style.fontWeight = "bold";

        button.addEventListener("click", () => {
            window.location.href = product.url;
        });

        itemCard.append(title, figure, price, description, contact, button);
        itemContainer.appendChild(itemCard);
    });
}

// 2. Filter logic for ALL, BRUT, FLEXIBLE, and LIMITED
function filterProducts(category) {
    const selected = category.trim().toLowerCase();

    if (selected === "all") {
        displayItems(products);
        return;
    }

    const filtered = products.filter(product =>
        String(product.fishPurchaseType).trim().toLowerCase().includes(selected)
    );

    displayItems(filtered);
}

// 3. Attach click events to all 4 navigation buttons
filterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();

        // Update active class styling
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        // Filter based on data-filter attribute
        const filterValue = button.getAttribute("data-filter");
        filterProducts(filterValue);
    });
});

// Initial page load: show ALL products
displayItems(products);