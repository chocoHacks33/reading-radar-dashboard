import {
  books,
  formatTargetDate,
  getPageGoalProgress,
  getReadingSummary,
  normalizePageGoal,
  percentRead,
} from "./lib.mjs";

const summary = getReadingSummary(books);

document.querySelector("[data-total-books]").textContent = summary.totalBooks;
document.querySelector("[data-pages-read]").textContent = summary.pagesRead.toLocaleString("en-SG");
document.querySelector("[data-currently-reading]").textContent = summary.currentlyReading;
document.querySelector("[data-completion-rate]").textContent = summary.completionRate + "%";

const shelf = document.querySelector("[data-book-shelf]");
const goalForm = document.querySelector("[data-goal-form]");
const goalInput = document.querySelector("[data-goal-input]");
const goalProgress = document.querySelector("[data-goal-progress]");
const goalPercentage = document.querySelector("[data-goal-percentage]");
const goalStatus = document.querySelector("[data-goal-status]");
const goalStorageKey = "reading-radar-pages-goal";

function loadPageGoal() {
  try {
    return normalizePageGoal(localStorage.getItem(goalStorageKey));
  } catch {
    return normalizePageGoal(null);
  }
}

function renderPageGoal(requestedGoal) {
  const progress = getPageGoalProgress(summary.pagesRead, requestedGoal);
  goalInput.value = progress.goal;
  goalProgress.max = progress.goal;
  goalProgress.value = Math.min(progress.current, progress.goal);
  goalPercentage.textContent = progress.percentage + "%";
  goalStatus.textContent = progress.isComplete
    ? "Goal reached — " + progress.current.toLocaleString("en-SG") + " pages recorded."
    : progress.remaining.toLocaleString("en-SG") + " pages to go · " + progress.current.toLocaleString("en-SG") + " recorded.";
}

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const goal = normalizePageGoal(goalInput.value);
  try {
    localStorage.setItem(goalStorageKey, String(goal));
  } catch {
    // The goal still works for this session when storage is unavailable.
  }
  renderPageGoal(goal);
});

renderPageGoal(loadPageGoal());

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const top = document.createElement("div");
  top.className = "book-card__top";

  const heading = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = book.title;
  const author = document.createElement("p");
  author.className = "book-card__author";
  author.textContent = book.author;
  heading.append(title, author);

  const status = document.createElement("span");
  status.className = "status status--" + book.status.toLowerCase();
  status.textContent = book.status;
  top.append(heading, status);

  const details = document.createElement("p");
  details.className = "book-card__details";
  details.textContent = book.genre + " · " + book.format + " · " + book.pages.toLocaleString("en-SG") + " pages";

  const progressLabel = document.createElement("div");
  progressLabel.className = "progress-label";
  const pageCount = document.createElement("span");
  pageCount.textContent = book.pagesRead.toLocaleString("en-SG") + " of " + book.pages.toLocaleString("en-SG") + " pages";
  const percentage = document.createElement("strong");
  percentage.textContent = percentRead(book) + "%";
  progressLabel.append(pageCount, percentage);

  const progress = document.createElement("progress");
  progress.max = 100;
  progress.value = percentRead(book);
  progress.setAttribute("aria-label", "Reading progress for " + book.title);

  const target = document.createElement("p");
  target.className = "target-date";
  target.textContent = "Target · " + formatTargetDate(book.targetDate);

  card.append(top, details, progressLabel, progress, target);
  return card;
}

books.forEach((book) => shelf.append(createBookCard(book)));

