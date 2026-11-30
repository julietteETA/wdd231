const membersUrl = "https://julietteeta.github.io/wdd231/chamber/data/members.json"; 
const spotlightContainer = document.querySelector('#member-card');
const spotlightButton = document.querySelector('#spot');

async function loadSpotlights() {
    try {
        const response = await fetch(membersUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        displaySpotlights(data.members);
    } catch (error) {
        console.error('Error fetching member spotlights:', error);
    }
}

function displaySpotlights(members) {
    // Filter only Silver ("2") and Gold ("3") members
    const qualifiedMembers = members.filter(member =>
        member.membershipLevel === "2" || member.membershipLevel === "3"
    );

    // Randomly shuffle the array
    for (let i = qualifiedMembers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [qualifiedMembers[i], qualifiedMembers[j]] = [qualifiedMembers[j], qualifiedMembers[i]];
    }

    // Select 3 random members (change 3 to 2 if you only want two cards)
    const selectedSpotlights = qualifiedMembers.slice(0, 3);

    // Clear the placeholder "Hello" text
    spotlightContainer.innerHTML = '';

    // Create and append the cards
    selectedSpotlights.forEach(member => {
        const card = document.createElement('article');
        card.classList.add('spotlight-card');

        const levelLabel = member.membershipLevel === "3" ? "Gold Member 🏅" : "Silver Member🥈  ";
        const href = member.url.startsWith('http') ? member.url : `https://${member.url}`;

        
        card.innerHTML = `
            <div class="card-header">
                <h3>${member.businessName}</h3>
                <p class="tagline">${member.businessTagLine}</p>
            </div>
            <div class="card-body">
                <img src="${member.imageUrl}" alt="${member.businessName} logo" loading="lazy">
                <div class="card-details">
                    <p><strong>Phone:</strong> ${member.phone}</p>
                    <p><strong>Website:</strong> <a href="${href}" target="_blank" rel="noopener">${member.url}</a></p>
                    <span class="badge ${member.membershipLevel === "3" ? 'gold' : 'silver'}">${levelLabel}</span>
                </div>
            
            </div>
        `;
        if(member.membershipLevel === "3") (
            card.style.backgroundColor = "rgb(254, 254, 0)"

        );
        if(member.membershipLevel === "2") (
            card.style.backgroundColor = "rgb(222, 222, 222)"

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