const jobContainer = document.querySelector("#job-cards");
const jsonUrl = "https://julietteeta.github.io/wdd231/finalproject/data/opportunity.json";

//  function to parse "DD-MM-YYYY" into a valid Date object (end of that day)
function parseDeadline(dateString) {
    const [day, month, year] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day, 23, 59, 59, 999);
}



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
    const present = new Date();

    jobs.forEach((job, index) => {
        //Recruitment status 
        const deadlineDate = parseDeadline(job.deadline);
        const isExpired = present > deadlineDate;
        const statusText = isExpired ? "Expired" : "Active";
        //Other element in the card
        const jobCard = document.createElement("section");
        jobCard.classList.add("job-card", `job-card-${index + 1}`);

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

        // Create and style the Recruitment Status element
        const status = document.createElement("p");
        status.textContent = `Status: ${statusText}`;
        status.classList.add("recruitment-status", isExpired ? "status-expired" : "status-active");
        status.style.fontStyle = "italic";
        status.style.color = isExpired ? "rgb(180, 0, 0)" : "rgb(0, 128, 0)";
        
        const button = document.createElement("button");
        button.type = "button";
        button.style.fontWeight = "bold";
        
        if (isExpired) {
            button.textContent = "Closed";
            button.disabled = true;
            button.style.backgroundColor = "rgb(200, 200, 200)";
            button.style.color = "rgb(100, 100, 100)";
            button.style.cursor = "not-allowed";
        } else {
            button.textContent = "Apply Now";
            button.style.color = "rgb(9, 3, 17)";



        button.addEventListener("click", () => {
            button.style.backgroundColor = "rgb(0, 88, 77)";
            button.style.color = "rgb(255, 255, 255)";
            button.style.fontWeight = "bolder";
            button.style.transition = "20ms";
            window.location.href = job.url;
        });
        
    }

        jobCard.append(title, salary, jobType, deadline, code, status, button);
        jobContainer.appendChild(jobCard);
    });
}

loadOpportunities();

// Add the recruitment status


