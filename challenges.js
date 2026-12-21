// challenges
const challenges = [
    {
        id: 1,
        title: "Sales Performance Analysis",
        track: "Data Analytics",
        difficulty: "Beginner",

        description: "Explore a sales dataset and discover what is driving business performance.",
        objective: "Analyse sales records to identify revenue trends, top-performing products and regions, and areas that need improvement.",
        skills: "Data cleaning, spreadsheet formulas, sorting, filtering and basic analysis.",
        outcome: "A clear summary of business performance, supported by findings from the dataset.",
        deliverable: "A cleaned spreadsheet containing your analysis, charts and a short report with recommendations."
    },

    {
        id: 2,
        title: "Customer Data Analysis",
        track: "Data Analytics",
        difficulty: "Beginner",

        description: "Turn customer records into useful insights about customer behaviour.",

        objective: "Study customer information to identify purchasing patterns, customer groups and common behaviours.",
        skills: "Data cleaning, spreadsheet formulas, Pivot Tables and basic data interpretation.",
        outcome: "An understanding of customer segments and the patterns that distinguish them.",
        deliverable: "A customer analysis report containing summary tables, charts and key findings."
    },

    {
        id: 3,
        title: "Business Dashboard",
        track: "Data Analytics",
        difficulty: "Intermediate",

        description: "Build a dashboard that makes important business information easy to understand.",
        objective: "Create a visual overview of business performance using relevant metrics and data.",
        skills: "Data preparation, Pivot Tables, charts, dashboard layout and data visualisation.",
        outcome: "A dashboard that allows someone to understand important business trends at a glance.",
        deliverable: "A functional dashboard with key performance indicators, charts and clear labels."
    },

    {
        id: 4,
        title: "Responsive Landing Page",
        track: "Web Development",
        difficulty: "Beginner",

        description: "Create a landing page that presents a product, service or organisation.",
        objective: "Build a structured webpage that communicates information clearly and works across different screen sizes.",
        skills: "HTML structure, CSS styling, Flexbox, layout and responsive design.",
        outcome: "A clean, responsive webpage that provides a good experience on desktop and mobile.",
        deliverable: "A published landing page with its HTML and CSS source files."
    },

    {
        id: 5,
        title: "Responsive Photo Gallery",
        track: "Web Development",
        difficulty: "Beginner",
        
        description: "Build a webpage that displays a collection of images in an organised gallery.",
        objective: "Create a responsive image gallery that adjusts its layout to different screen sizes.",
        skills: "HTML images, CSS Grid, Flexbox, spacing, image sizing and media queries.",
        outcome: "A responsive gallery that displays images neatly on desktop, tablet and mobile devices.",
        deliverable: "A published photo gallery containing organised images with appropriate descriptions."
    },

    {
        id: 6,
        title: "Personal Portfolio Website",
        track: "Web Development",
        difficulty: "Intermediate",

        description: "Build a personal website that showcases your skills, projects and experience.",
        objective: "Create a professional online presence where visitors can learn about you and explore your work.",
        skills: "HTML, CSS, responsive layouts, navigation and basic JavaScript.",
        outcome: "A personal portfolio that presents your work in a clear and organised way.",
        deliverable: "A deployed portfolio website containing an introduction, skills, projects and contact section."
    },    
    
    {
        id: 7,
        title: "Inventory & Stock Analysis",
        track: "Data Analytics",
        difficulty: "Beginner",

        description: "Analyse inventory records to understand stock levels, product movement and potential shortages.",
        objective: "Examine inventory data to identify fast-moving products, slow-moving stock and items that need restocking.",
        skills: "Spreadsheet formulas, sorting, filtering, Pivot Tables and basic data analysis.",
        outcome: "A better understanding of inventory movement and stock management.",
        deliverable: "An inventory analysis spreadsheet containing stock summaries, charts and restocking recommendations."
    },

    {
        id: 8,
        title: "Marketing Campaign Analysis",
        track: "Data Analytics",
        difficulty: "Intermediate",

        description: "Evaluate marketing campaign data to understand which campaigns are performing best.",
        objective: "Compare campaign performance using metrics such as reach, clicks, conversions and spending.",
        skills: "Spreadsheet formulas, data cleaning, Pivot Tables, percentage calculations and data visualisation.",
        outcome: "An understanding of campaign performance and how marketing resources can be used more effectively.",
        deliverable: "A marketing performance report containing comparison tables, charts and recommendations."
    },

    {
        id: 9,
        title: "Employee Performance Analysis",
        track: "Data Analytics",
        difficulty: "Intermediate",

        description: "Explore employee records to identify patterns in workforce performance and attendance.",
        objective: "Analyse workforce data to understand attendance patterns, departmental performance and employee trends.",
        skills: "Data cleaning, spreadsheet formulas, Pivot Tables, charts and data interpretation.",
        outcome: "A summary of workforce trends supported by findings from the employee dataset.",
        deliverable: "An employee analysis report containing summary tables, visualisations and key observations."
        },

        {
        id: 10,
        title: "Multi-Page Business Website",
        track: "Web Development",
        difficulty: "Intermediate",

        description: "Develop a multi-page website for a fictional business or organisation.",
        objective: "Create a connected website with consistent navigation, reusable layouts and clearly organised content.",
        skills: "HTML, CSS, Flexbox, navigation links, responsive design and basic JavaScript.",
        outcome: "A complete website that allows visitors to navigate between different sections and pages easily.",
        deliverable: "A deployed multi-page website containing a homepage, about page, services page and contact page."
    },

    {
        id: 11,
        title: "Interactive Quiz Application",
        track: "Web Development",
        difficulty: "Intermediate",

        description: "Build a quiz application where users can answer questions and receive their results.",
        objective: "Develop an interactive quiz that presents questions, records answers and calculates the user's final score.",
        skills: "HTML, CSS, JavaScript, arrays, objects, functions, event listeners and DOM manipulation.",
        outcome: "A functional quiz experience with question navigation, score calculation and feedback.",
        deliverable: "A deployed quiz application with multiple questions, answer selection and a results screen."
    },

    {
        id: 12,
        title: "Personal Expense Tracker",
        track: "Web Development",
        difficulty: "Intermediate",

        description: "Create an application that helps users record and monitor their daily expenses.",
        objective: "Build an interface where users can add expenses, categorise transactions and view their spending totals.",
        skills: "HTML forms, CSS, JavaScript, arrays, objects, DOM manipulation and local storage.",
        outcome: "A working expense tracker that organises transactions and displays basic spending summaries.",
        deliverable: "A responsive expense tracking application that saves expense records in the browser."
    },

    {
        id: 13,
        title: "Sales Forecasting & Trend Analysis",
        track: "Data Analytics",
        difficulty: "Advanced",

        description: "Use historical sales data to identify trends and estimate future business performance.",
        objective: "Analyse historical sales records, identify seasonal patterns and develop forecasts to support business planning.",
        skills: "Advanced spreadsheet functions, SQL, data visualisation, trend analysis and forecasting techniques.",
        outcome: "A forecast of future sales performance supported by historical data and identified trends.",
        deliverable: "A sales forecasting report containing historical analysis, forecast charts and business recommendations."
    },

    {
        id: 14,
        title: "Customer Churn & Retention Analysis",
        track: "Data Analytics",
        difficulty: "Advanced",

        description: "Investigate customer records to understand why customers stop using a business and how retention can improve.",
        objective: "Analyse customer activity, subscription records and transaction history to identify churn patterns and factors associated with customer loss.",
        skills: "SQL queries, data cleaning, JOIN operations, aggregations, Pivot Tables and advanced data visualisation.",
        outcome: "An understanding of customer churn patterns and practical ways a business can improve customer retention.",
        deliverable: "A customer retention analysis report containing SQL queries, visualisations and recommendations."
    },

    {
        id: 15,
        title: "API-Powered Weather Dashboard",
        track: "Web Development",
        difficulty: "Advanced",

        description: "Build a weather dashboard that retrieves and displays real-time weather information for different locations.",
        objective: "Develop an application that connects to a weather API, retrieves weather information and presents it in an organised interface.",
        skills: "HTML, CSS, JavaScript, Fetch API, asynchronous JavaScript, JSON and error handling.",
        outcome: "A responsive dashboard that displays weather information based on a user's selected location.",
        deliverable: "A deployed weather application with location search, current weather information and appropriate loading and error states."
    },

    {
        id: 16,
        title: "Task Management Application",
        track: "Web Development",
        difficulty: "Advanced",

        description: "Develop a task management application that allows users to organise and track their activities.",
        objective: "Build an application where users can create, edit, delete, categorise and track tasks through different completion states.",
        skills: "HTML, CSS, JavaScript, DOM manipulation, arrays, objects, local storage and event handling.",
        outcome: "A functional task management application that maintains task records and makes it easy to monitor progress.",
        deliverable: "A responsive task management application with task creation, editing, deletion, filtering and persistent browser storage."
    }
];


const challengeGrid = document.getElementById("challenge-grid");
const trackFilter = document.getElementById("track-filter");
const difficultyFilter = document.getElementById("difficulty-filter");
const challengeCount = document.getElementById("challenge-count");
const noChallenges = document.getElementById("no-challenges");

const modal = document.getElementById("challenge-modal");
const closeModal = document.getElementById("close-modal");


// generate challenge cards
function displayChallenges(challengeList) {
  challengeGrid.innerHTML = "";
  challengeList.forEach(function(challenge) {
    const card = document.createElement("article");
    card.classList.add("challenge-card");
    card.innerHTML = `
      <div class="challenge-meta">
        <span class="challenge-tag">${challenge.track}</span>
        <span class="challenge-tag">${challenge.difficulty}</span>
      </div>

      <h3>${challenge.title}</h3>
      <p>${challenge.description}</p>
      <p class="challenge-outcome"> <strong>Expected outcome:</strong> ${challenge.outcome}</p>

      <button type="button" class="button button-navy view-challenge" data-id="${challenge.id}">View Challenge</button>
    `;

    challengeGrid.appendChild(card);
  });

  challengeCount.textContent = `${challengeList.length} challenge(s) found`;
  noChallenges.hidden = challengeList.length !== 0;
}


// filtering
function filterChallenges() {
  const selectedTrack = trackFilter.value;
  const selectedDifficulty = difficultyFilter.value;
  const filteredChallenges = challenges.filter(function(challenge) {
    const matchesTrack =
      selectedTrack === "all" || challenge.track === selectedTrack;

    const matchesDifficulty =
      selectedDifficulty === "all" || challenge.difficulty === selectedDifficulty;

    return matchesTrack && matchesDifficulty;
  });

  displayChallenges(filteredChallenges);
}


// generate modal detailss

function showChallengeDetails(challengeId) {

  const selectedChallenge = challenges.find(function(challenge) {
    return challenge.id === challengeId;
  });

  if (!selectedChallenge) {
    return;
  }

  document.getElementById("modal-track").textContent = `${selectedChallenge.track} | ${selectedChallenge.difficulty}`;
  document.getElementById("modal-title").textContent = selectedChallenge.title;
  document.getElementById("modal-description").textContent = selectedChallenge.description;
  document.getElementById("modal-objective").textContent = selectedChallenge.objective;
  document.getElementById("modal-skills").textContent = selectedChallenge.skills;
  document.getElementById("modal-outcome").textContent = selectedChallenge.outcome;
  document.getElementById("modal-deliverable").textContent = selectedChallenge.deliverable;
  modal.showModal();
}


// event listeners
trackFilter.addEventListener("change", filterChallenges);
difficultyFilter.addEventListener("change", filterChallenges);


// challenge btns
challengeGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("view-challenge")) {
    const challengeId = Number(event.target.dataset.id);
    showChallengeDetails(challengeId);
  }
});

// close modal
closeModal.addEventListener("click", function() {
  modal.close();
});

modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    modal.close();
  }
});


displayChallenges(challenges);