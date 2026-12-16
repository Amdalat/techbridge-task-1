// data analytics tasks
const analyticsTasks = [
  {
    title: "Data Cleaning Basics",
    day: 1,
    difficulty: "Beginner",
    description: "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types."
  },
  {
    title: "Formulas & Pivot Tables",
    day: 4,
    difficulty: "Beginner",
    description: "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset."
  },
  {
    title: "Data Visualization",
    day: 8,
    difficulty: "Beginner &rarr; Intermediate",
    description: "Create charts and a simple dashboard that communicate useful insights from a dataset."
  },
  {
    title: "Introduction to SQL",
    day: 11,
    difficulty: "Beginner &rarr; Intermediate",
    description: "Practice basic SQL queries and use them to answer real-world questions about data."
  },
  {
    title: "SQL Joins & Aggregations",
    day: 15,
    difficulty: "Intermediate",
    description: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables."
  },
  {
    title: "Lookup Functions & Data Wrangling",
    day: 19,
    difficulty: "Intermediate",
    description: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches."
  },
  {
    title: "Mini Analysis Project",
    day: 22,
    difficulty: "Intermediate",
    description: "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations."
  },
  {
    title: "Capstone Project",
    day: 26,
    difficulty: "Intermediate",
    description: "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables."
  }
];

// web dev tasks
const webTasks = [
  {
    title: "Build the TechBridge Homepage",
    day: 1,
    difficulty: "Beginner",
    description: "Create the first version of the TechBridge website using HTML and CSS."
  },
  {
    title: "Build the TechBridge Programs Experience",
    day: 4,
    difficulty: "Beginner",
    description: "Create a Programs experience presenting TechBridge's available learning programs."
  },
  {
    title: "Build the Internship Tasks Experience",
    day: 8,
    difficulty: "Beginner &rarr; Intermediate",
    description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey."
  },
  {
    title: "Build an Interactive Internship Roadmap",
    day: 11,
    difficulty: "Beginner &rarr; Intermediate",
    description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks."
  },
  {
    title: "Build the Intern Registration Experience",
    day: 15,
    difficulty: "Intermediate",
    description: "Create a professional registration and onboarding interface for TechBridge interns."
  },
  {
    title: "Build the Task Submission System",
    day: 19,
    difficulty: "Intermediate",
    description: "Create an interface through which interns can prepare and submit their task work."
  },
  {
    title: "Build the Intern Dashboard",
    day: 22,
    difficulty: "Intermediate",
    description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions."
  },
  {
    title: "Build the Complete TechBridge Internship Platform",
    day: 26,
    difficulty: "Intermediate",
    description: "Combine the different components created during the internship into a complete TechBridge platform."
  }
];


const timeline = document.querySelector(".task-timeline");
const selectedTrack = document.querySelector("#selected-track");
const analyticsBtn = document.querySelector("#analytics-btn");
const webBtn = document.querySelector("#web-btn");

const filterButtons = document.querySelectorAll(".status-filters button");

let currentFilter = "all";

// current day
const startDate = "2026-12-03";

const start = new Date(startDate + "T00:00:00");
const today = new Date();

const startUTC = Date.UTC(
  start.getFullYear(), start.getMonth(), start.getDate()
);

const todayUTC = Date.UTC(
  today.getFullYear(), today.getMonth(), today.getDate()
);

const currentDay = Math.floor((todayUTC - startUTC) / 86400000) + 1;

// filtering
function filterTasks() {
  const tasks = document.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    task.hidden =
      currentFilter !== "all" &&
      task.dataset.status !== currentFilter;
  });
}

// generate the tasks
function displayTasks(track) {
  let tasks;

  if (track === "analytics") {
    tasks = analyticsTasks;
    selectedTrack.textContent = "Data Analytics";
  } else {
    tasks = webTasks;
    selectedTrack.textContent = "Web Development";
  }

  timeline.innerHTML = "";

  let currentTask = null;

  tasks.forEach((task, index) => {
    const item = document.createElement("li");

    item.className = "task-item";
    item.dataset.day = task.day;

    if (task.day <= currentDay) {
      item.dataset.status = "introduced";
      currentTask = item;
    } else {
      item.dataset.status = "upcoming";
    }

    item.innerHTML = `
      <span class="task-marker">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <article class="task-card">
        <div class="task-meta">
          <span class="task-day">
            DAY ${String(task.day).padStart(2, "0")}
          </span>
          <span class="task-level">${task.difficulty}</span>
        </div>

        <h3>${task.title}</h3>
        <p>${task.description}</p>

        <details>
          <summary>View task details</summary>
          <p>${task.details}</p>
        </details>
      </article>
    `;

    timeline.appendChild(item);
  });

  // highlight the current taskk
  if (currentTask && currentDay >= 1 && currentDay <= 30) {
    currentTask.classList.add("current-task");
  }

  analyticsBtn.classList.toggle("active", track === "analytics");
  webBtn.classList.toggle("active", track === "web");

  filterTasks();
}

// filter by track
analyticsBtn.addEventListener("click", () => {
  displayTasks("analytics");
});

webBtn.addEventListener("click", () => {
  displayTasks("web");
});

// filter buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterTasks();
  });
});

displayTasks("web");