// Load stored data
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
let applicants = JSON.parse(localStorage.getItem("applicants")) || [];

/* ================= LOGIN ================= */
function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Permanent login credentials
    const validUsername = "admin";
    const validPassword = "admin1234";

    if (username === validUsername && password === validPassword) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Username or Password");
    }
}

/* ================= LOGOUT ================= */
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

/* ================= ADD JOB ================= */
function addJob() {
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const company = document.getElementById("company").value.trim();
    const location = document.getElementById("location").value.trim();

    if (jobTitle === "" || company === "" || location === "") {
        alert("Please fill all job fields");
        return;
    }

    jobs.push({ jobTitle, company, location });
    localStorage.setItem("jobs", JSON.stringify(jobs));

    document.getElementById("jobTitle").value = "";
    document.getElementById("company").value = "";
    document.getElementById("location").value = "";

    displayJobs();
}

/* ================= DISPLAY JOBS ================= */
function displayJobs() {
    const jobList = document.getElementById("jobList");
    if (!jobList) return;

    jobList.innerHTML = "";

    jobs.forEach((job, index) => {
        jobList.innerHTML += `
            <tr>
                <td>${job.jobTitle}</td>
                <td>${job.company}</td>
                <td>${job.location}</td>
                <td><button onclick="deleteJob(${index})">Delete</button></td>
            </tr>
        `;
    });

    const totalJobs = document.getElementById("totalJobs");
    if (totalJobs) totalJobs.innerText = jobs.length;
}

/* ================= DELETE JOB ================= */
function deleteJob(index) {
    jobs.splice(index, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs();
}

/* ================= ADD APPLICANT ================= */
function addApplicant() {
    const applicantName = document.getElementById("applicantName").value.trim();
    const appliedJob = document.getElementById("appliedJob").value.trim();
    const status = document.getElementById("status").value;

    if (applicantName === "" || appliedJob === "") {
        alert("Please fill all applicant fields");
        return;
    }

    applicants.push({ applicantName, appliedJob, status });
    localStorage.setItem("applicants", JSON.stringify(applicants));

    document.getElementById("applicantName").value = "";
    document.getElementById("appliedJob").value = "";

    displayApplicants();
}

/* ================= DISPLAY APPLICANTS ================= */
function displayApplicants() {
    const applicantList = document.getElementById("applicantList");
    if (!applicantList) return;

    applicantList.innerHTML = "";

    applicants.forEach((applicant, index) => {
        applicantList.innerHTML += `
            <tr>
                <td>${applicant.applicantName}</td>
                <td>${applicant.appliedJob}</td>
                <td>${applicant.status}</td>
                <td><button onclick="deleteApplicant(${index})">Delete</button></td>
            </tr>
        `;
    });

    const totalApplicants = document.getElementById("totalApplicants");
    const selectedApplicants = document.getElementById("selectedApplicants");

    if (totalApplicants) totalApplicants.innerText = applicants.length;

    const selectedCount = applicants.filter(app => app.status === "Selected").length;
    if (selectedApplicants) selectedApplicants.innerText = selectedCount;
}

/* ================= DELETE APPLICANT ================= */
function deleteApplicant(index) {
    applicants.splice(index, 1);
    localStorage.setItem("applicants", JSON.stringify(applicants));
    displayApplicants();
}

/* ================= PAGE SECURITY ================= */
if (window.location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

/* ================= INITIAL LOAD ================= */
displayJobs();
displayApplicants();