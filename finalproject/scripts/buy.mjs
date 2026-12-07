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
        price.style.fontWeight = "bolder";
        price.style.fontSize = "24px";

        const description = document.createElement("p");
        description.textContent = product.fishPurchaseType;

        const contact = document.createElement("p");
        contact.textContent = product.fishCode;


        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Learn More";
        button.style.color = "rgb(9, 3, 17)"
        button.style.fontWeight = "bold";
        

        button.addEventListener("click", () => {
            window.location.href = product.url;
            button.style.backgroundColor = "rgb(0, 88, 77)";
            button.style.color = "rgb(255, 255, 255)" 
            button.style.fontWeight = "bolder";
            button.style.transition = "20ms";
            
        });

        itemCard.append(title, figure, price, description,contact, button);
        itemContainer.appendChild(itemCard);
        
    });
}

loadCard();

//Respond to the main navigation menu items by filtering and displaying the products as follows:

filterLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault(); 

        // Update active state on filter menu links
        filterLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");

        const filterType = link.dataset.filter.toLowerCase();

        if (filterType === "all") {
            displayItems(products);
        } else {
            const filteredProducts = products.filter(
                (product) => product.fishPurchaseType.trim().toLowerCase() === filterType
            );
            displayItems(filteredProducts);
        }
    });
});










