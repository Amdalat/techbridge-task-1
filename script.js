// current task
const startDate = "2026-12-03";
const tasks = document.querySelectorAll(".task-item");

let currentDay = null;

if (startDate) {
  const start = new Date(startDate + "T00:00:00");
  const today = new Date();

  const startUTC = Date.UTC(
    start.getFullYear(), start.getMonth(), start.getDate()
  );

  const todayUTC = Date.UTC(
    today.getFullYear(), today.getMonth(), today.getDate()
  );

  currentDay = Math.floor((todayUTC - startUTC) / 86400000) + 1;

  let currentTask = null;

  tasks.forEach((task) => {
    const taskDay = Number(task.dataset.day);

    if (taskDay <= currentDay) {
      task.dataset.status = "introduced";
      currentTask = task;
    } else {
      task.dataset.status = "upcoming";
    }
  });

  if (currentTask && currentDay <= 30) {
    currentTask.classList.add("current-task");
  }
}

// filtering
const filterButtons = document.querySelectorAll(".filters button");
const firstActiveBtn = document.querySelector(".filters button");
firstActiveBtn.classList.add("active");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    tasks.forEach((task) => {
      task.hidden =
        filter !== "all" && task.dataset.status !== filter;
    });
  });
});