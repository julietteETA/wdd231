//Display cards
import { products } from "../data/fishes.mjs";
const itemContainer = document.querySelector("#item-card");
async function loadCard() {
    try {
        const { products } = await import("../data/fishes.mjs");
        displayItems(products);
    } catch (error) {
        console.error("Error loading products:", error);
        itemContainer.innerHTML = "<p>Unable to load items at this time.</p>";
    }
}

function displayItems(products) {
    products.forEach((product, index) => {
        const itemCard = document.createElement("section");
        itemCard.classList.add(("itemCard", `itemCard-${index + 1}`));

        const title = document.createElement("h2");
        title.textContent = product.fishName;

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = product.imageUrl;
        img.alt = product.fishName;
        img.loading = "lazy";
        img.width = "5";
        img.height = "5";
        figure.appendChild(img);

        const price = document.createElement("p");
        price.textContent = product.price;

        const description = document.createElement("p");
        description.textContent = product.fishPurchaseType;

        const contact = document.createElement("p");
        contact.textContent = product.fishCode;

        const url = document.createElement("a");
        url.textContent = product.url;
        url.style.fontStyle = "italic";
        url.style.color = "rgb(52, 2, 127)"



        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "learn more";
        button.style.color = "rgb(22, 0, 54)"

        itemCard.append(title, figure, price, description,contact, url, button);
        itemContainer.appendChild(itemCard);
        
    });
}

loadCard();


