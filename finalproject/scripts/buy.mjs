//Display cards
import { products } from "../data/product.mjs";
const itemContainer = document.querySelector("#item-card");
async function loadCard() {
    try {
        const { products } = await import("../data/product.mjs");
        displayItems(items);
    } catch (error) {
        console.error("Error loading items:", error);
        container.innerHTML = "<p>Unable to load items at this time.</p>";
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

//Local storage
const visitBanner = document.querySelector('#visit-message');

// 1. Visitor Tracking with localStorage
function displayVisitMessage() {
    const msPerDay = 86400000; // 1000 * 60 * 60 * 24
    const lastVisit = Number(localStorage.getItem("lastVisitDate"));
    const now = Date.now();
    let message = "";

    if (!lastVisit) {
        message = "Welcome! Let us know if you have any questions.";
    } else {
        const timeDiff = now - lastVisit;
        const daysBetween = Math.floor(timeDiff / msPerDay);

        if (daysBetween < 1) {
            message = "Back so soon! Awesome!";
        } else if (daysBetween === 1) {
            message = "You last visited 1 day ago.";
        } else {
            message = `You last visited ${daysBetween} days ago.`;
        }
    }

    // Render message with a close button
    visitBanner.innerHTML = `
    <span>${message}</span>
    <button type="button" id="close-banner" aria-label="Close message">&times;</button>
  `;

    document.querySelector('#close-banner').addEventListener('click', () => {
        visitBanner.style.display = 'none';
    });

    // Save current visit timestamp for next time
    localStorage.setItem('lastVisitDate', now);
}

displayVisitMessage();
