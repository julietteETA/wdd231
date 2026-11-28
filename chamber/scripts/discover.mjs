import { items } from "../data/items.mjs";
const itemContainer = document.querySelector("#item-card");
async function loadCard() {
    try {
        const { items } = await import("../data/items.mjs");
        displayItems(items);
    } catch (error) {
        console.error("Error loading items:", error);
        container.innerHTML = "<p>Unable to load items at this time.</p>";
    }
}

function displayItems(items) {
    items.forEach((item, index) => {
        const itemCard = document.createElement("section");
        itemCard.classList.add(('itemCard', `itemCard-${index + 1}`));

        const title = document.createElement("h2");
        title.textContent = item.name;

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = item.imageUrl;
        img.alt = item.name;
        img.loading = "lazy";
        figure.appendChild(img);

        const address = document.createElement("p");
        address.textContent = item.address;

        const description = document.createElement("p");
        description.textContent = item.description;

        const contact = document.createElement("p");
        contact.textContent = item.contact;

        const url = document.createElement("p");
        url.textContent = item.url;
        url.style.fontStyle = "italic";
        url.style.color = "rgb(69, 9, 126)"



        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "learn more";

        itemCard.append(title, figure, address, description,contact, url, button);
        itemContainer.appendChild(itemCard);
        
    });
}

loadCard();