const jobContainer = document.querySelector("#job-cards");
const jsonUrl = "https://julietteeta.github.io/wdd231/finalproject/data/opportunity.json";

async function loadOpportunities() {
    try {
        const response = await fetch(jsonUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        
        displayJobs(data.opportunities);
    } catch (error) {
        console.error("Error loading job opportunities:", error);
        jobContainer.innerHTML = "<p>Unable to load job opportunities at this time.</p>";
    }
}

function displayJobs(jobs) {
    jobContainer.innerHTML = "";

    jobs.forEach((job, index) => {
        const jobCard = document.createElement("section");
        jobCard.classList.add("job-card", `job-card-${index + 1}`);

        const title = document.createElement("h2");
        title.textContent = job.jobName;

        const salary = document.createElement("p");
        salary.textContent = `Salary: ${job.Salary}`;
        salary.style.fontWeight = "bolder";
        salary.style.fontSize = "20px";

        const jobType = document.createElement("p");
        jobType.textContent = `Type: ${job.type}`;

        const deadline = document.createElement("p");
        deadline.textContent = `Deadline: ${job.deadline}`;

        const code = document.createElement("p");
        code.textContent = `Code: ${job.fishCode}`;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Apply Now";
        button.style.color = "rgb(9, 3, 17)";
        button.style.fontWeight = "bold";

        button.addEventListener("click", () => {
            button.style.backgroundColor = "rgb(0, 88, 77)";
            button.style.color = "rgb(255, 255, 255)";
            button.style.fontWeight = "bolder";
            button.style.transition = "20ms";
            window.location.href = job.url;
        });

        jobCard.append(title, salary, jobType, deadline, code, button);
        jobContainer.appendChild(jobCard);
    });
}

loadOpportunities();

// Add the recruitment status

function addRecruitmentStatus(jobs) {
    // Get today's date and reset time to midnight for an accurate day-by-day comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return jobs.map(job => {
        const deadlineDate = new Date(job.deadline);
        deadlineDate.setHours(0, 0, 0, 0);

        // If the deadline is today or in the future, it's Active
        const isExpired = deadlineDate < today;

        return {
            ...job,
            status: isExpired ? "Expired" : "Active"
        };
    });
}
// Example Usage:
 addRecruitmentStatus();
