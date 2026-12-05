const fishesUrl = "https://julietteeta.github.io/wdd231/finalproject/data/fishes.json";
const spotlightContainer = document.querySelector("#fish-card");
const spotlightButton = document.querySelector("#spot");

async function loadSpotlights() {
    try {
        const response = await fetch(fishesUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        displaySpotlights(data.products);
    } catch (error) {
        console.error('Error fetching products spotlights:', error);
    }
}

function displaySpotlights(products) {
    // Filter only Silver ("2") and Gold ("3") members
    const qualifiedProducts = products.filter(product =>
        product.rate === "2" || product.rate === "3"
    );

    // Randomly shuffle the array
    for (let i = qualifiedProducts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [qualifiedProducts[i], qualifiedProducts[j]] = [qualifiedProducts[j], qualifiedProducts[i]];
    }

    // Select 3 random members (change 3 to 2 if you only want two cards)
    const selectedSpotlights = qualifiedProducts.slice(0, 3);

    // Clear the placeholder "Hello" text
    spotlightContainer.innerHTML = '';

    // Create and append the cards
    selectedSpotlights.forEach(product => {
        const card = document.createElement('article');
        card.classList.add('spotlight-card');

        const levelLabel = product.rate === "3" ? "Gold 🏅" : "Silver 🥈  ";
        const href = product.url.startsWith('http') ? product.url : `https://${product.url}`;


        card.innerHTML = `
            <div class="card-header">
                <h3>${product.fishName}</h3>
                <p class="tagline">${product.fishCode}</p>
            </div>
            <div class="card-body">
                <img src="${product.imageUrl}" alt="${product.fishName}" loading="lazy" width ="5" height ="5">
                <div class="card-details">
                    <p><strong>Type:</strong> ${product.fishPurchaseType}</p>
                    <p><strong>More Info:</strong> <a href="${href}" target="_blank" rel="noopener">${product.url}</a></p>
                    <span class="badge ${product.rate=== "3" ? "gold" : "silver"}">${levelLabel}</span>
                </div>
            
            </div>
        `;
        
        if (product.rate === "3") (
            card.style.backgroundColor = "rgb(0, 88, 77)" 
            
        );
        if (product.rate === "3") (
            card.style.color = "rgb(255, 255, 255)"

        );
        


        if (product.rate === "2") (
            card.style.backgroundColor =" rgb(6, 138, 121)" 

        );





        spotlightContainer.appendChild(card);
    });
}

// Load spotlights automatically when the page renders
loadSpotlights();

//  refresh random spotlights when the button is clicked
if (spotlightButton) {
    spotlightButton.addEventListener('click', loadSpotlights);
}
