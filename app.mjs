import { books, formatTargetDate, getReadingSummary, getUpcomingTargets, percentRead } from "./lib.mjs";

const summary = getReadingSummary(books);

document.querySelector("[data-total-books]").textContent = summary.totalBooks;
document.querySelector("[data-pages-read]").textContent = summary.pagesRead.toLocaleString("en-SG");
document.querySelector("[data-currently-reading]").textContent = summary.currentlyReading;
document.querySelector("[data-completion-rate]").textContent = summary.completionRate + "%";

const shelf = document.querySelector("[data-book-shelf]");
const targetList = document.querySelector("[data-target-list]");

function targetLabel(days) {
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return "Due in " + days + " days";
}

const upcomingTargets = getUpcomingTargets(books);

if (upcomingTargets.length === 0) {
  const emptyState = document.createElement("li");
  emptyState.className = "target-list__empty";
  emptyState.textContent = "No reading targets are due in the next 30 days.";
  targetList.append(emptyState);
}

upcomingTargets.forEach(({ book, daysRemaining }) => {
  const item = document.createElement("li");
  const title = document.createElement("strong");
  title.textContent = book.title;
  const detail = document.createElement("span");
  const pagesRemaining = Math.max(0, book.pages - book.pagesRead);
  detail.textContent = targetLabel(daysRemaining) + " · " + pagesRemaining.toLocaleString("en-SG") + " pages left";
  item.append(title, detail);
  targetList.append(item);
});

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

