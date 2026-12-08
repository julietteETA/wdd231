// Display and filter cards
import { products } from "../data/fishes.mjs";

const productsContainer = document.querySelector("#filtered-products-container");

async function loadCard() {
    try {
        displayItems(products);
    } catch (error) {
        console.error("Error loading products:", error);
        productsContainer.innerHTML = "<p>Unable to load items at this time.</p>";
    }
}

function displayItems(productList) {
    // Clear existing cards before displaying new ones
    productsContainer.innerHTML = "";

    productList.forEach((product, index) => {
        const fishCard = document.createElement("section");
        fishCard.classList.add("fish-card", `fish-card-${index + 1}`);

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
            button.style.backgroundColor = "rgb(0, 88, 77)";
            button.style.color = "rgb(255, 255, 255)";
            button.style.fontWeight = "bolder";
            button.style.transition = "20ms";
            window.location.href = product.url;
        });

        fishCard.append(title, figure, price, description, contact, button);
        productsContainer.appendChild(fishCard);
    });
}

//update the active class on #filter-menu links
const filterLinks = document.querySelectorAll("#filter-menu a");
function setActiveLink(activeLink) {
    filterLinks.forEach((link) => link.classList.remove("active"));
    activeLink.classList.add("active");
}

// All
const allLink = document.querySelector("#all");
allLink.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveLink(allLink);
    displayItems(products);
});

// Brut
const brutLink = document.querySelector("#brut");
brutLink.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveLink(brutLink);
    const brutProducts = products.filter(
        (product) => product.fishPurchaseType.trim().toLowerCase() === "brut"
    );
    displayItems(brutProducts);
});

// Flexible
const flexibleLink = document.querySelector("#flexible");
flexibleLink.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveLink(flexibleLink);
    const flexibleProducts = products.filter(
        (product) => product.fishPurchaseType.trim().toLowerCase() === "flexible"
    );
    displayItems(flexibleProducts);
});

// Limited
const limitedLink = document.querySelector("#limited");
limitedLink.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveLink(limitedLink);
    const limitedProducts = products.filter(
        (product) => product.fishPurchaseType.trim().toLowerCase() === "limited"
    );
    displayItems(limitedProducts);
});

loadCard();

