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
