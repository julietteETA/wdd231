const jobContainer = document.querySelector("#job-cards");
const jsonUrl = "https://julietteeta.github.io/wdd231/finalproject/data/opportunity.json";
const filterButtons = document.querySelectorAll(".filter-btn");

let allJobs = [];

// 1. Helper function to convert "DD-MM-YYYY" string into a JavaScript Date
function parseDeadline(dateString) {
    const [day, month, year] = dateString.split("-").map(Number);
    // Sets cutoff to the very end of the deadline day (23:59:59)
    return new Date(year, month - 1, day, 23, 59, 59, 999);
}

// 2. Connect your HTML filter buttons (All, Active, Expired)
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active-filter"));
        button.classList.add("active-filter");

        const filterValue = button.getAttribute("data-filter");

        if (filterValue === "All") {
            displayJobs(allJobs);
        } else {
            const filteredJobs = allJobs.filter(job => job.calculatedStatus === filterValue);
            displayJobs(filteredJobs);
        }
    });
});

// 3. Fetch JSON and generate the status in JavaScript
async function loadOpportunities() {
    try {
        const response = await fetch(jsonUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const today = new Date();

        // Create the status property directly in JavaScript
        allJobs = data.opportunities.map(job => {
            const deadlineDate = parseDeadline(job.deadline);
            const isExpired = today > deadlineDate;

            return {
                ...job,
                isExpired: isExpired,
                calculatedStatus: isExpired ? "Expired" : "Active"
            };
        });

        displayJobs(allJobs);
    } catch (error) {
        console.error("Error loading job opportunities:", error);
        jobContainer.innerHTML = "<p>Unable to load job opportunities at this time.</p>";
    }
}

// 4. Build the HTML cards including the newly created status line
function displayJobs(jobs) {
    jobContainer.innerHTML = "";

    if (jobs.length === 0) {
        jobContainer.innerHTML = "<p>No job opportunities found for this filter.</p>";
        return;
    }

    jobs.forEach((job, index) => {
        const jobCard = document.createElement("section");
        jobCard.classList.add("job-card", `job-card-${index + 1}`);
        if (job.isExpired) {
            jobCard.classList.add("expired");
        }

        const title = document.createElement("h2");
        title.textContent = job.jobName;

        const salary = document.createElement("p");
        salary.textContent = `Salary: ${job.Salary}`;
        salary.style.fontWeight = "bold";
        salary.style.fontSize = "15px";

        const jobType = document.createElement("p");
        jobType.textContent = `Type: ${job.type}`;

        const deadline = document.createElement("p");
        deadline.textContent = `Deadline: ${job.deadline}`;

        const code = document.createElement("p");
        code.textContent = `Code: ${job.fishCode}`;

        // Create the Status line in JavaScript
        const statusLine = document.createElement("p");
        statusLine.textContent = `Status: ${job.calculatedStatus}`;
        statusLine.classList.add("recruitment-status");
        statusLine.style.fontStyle = "italic";
        statusLine.style.color = job.isExpired ? "rgb(180, 0, 0)" : "rgb(0, 128, 0)";

        const button = document.createElement("button");
        button.type = "button";
        button.style.fontWeight = "bold";

        if (job.isExpired) {
            button.textContent = "Closed";
            button.disabled = true;
            button.style.backgroundColor = "rgb(200, 200, 200)";
            button.style.color = "rgb(100, 100, 100)";
            button.style.cursor = "not-allowed";
        } else {
            button.textContent = "Apply Now";
            

            button.addEventListener("click", () => {
                button.style.backgroundColor = "rgb(0, 88, 77)";
                button.style.color = "rgb(255, 255, 255)";
                button.style.fontWeight = "bolder";
                button.style.transition = "20ms";
                window.location.href = job.url;
            });
        }

        // Append all elements including statusLine
        jobCard.append(title, salary, jobType, deadline, code, statusLine, button);
        jobContainer.appendChild(jobCard);
    });
}

loadOpportunities();


