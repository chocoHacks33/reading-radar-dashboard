import { books, formatTargetDate, getReadingSummary, percentRead, sortBooks } from "./lib.mjs";

const summary = getReadingSummary(books);

document.querySelector("[data-total-books]").textContent = summary.totalBooks;
document.querySelector("[data-pages-read]").textContent = summary.pagesRead.toLocaleString("en-SG");
document.querySelector("[data-currently-reading]").textContent = summary.currentlyReading;
document.querySelector("[data-completion-rate]").textContent = summary.completionRate + "%";

const shelf = document.querySelector("[data-book-shelf]");
const sortSelect = document.querySelector("[data-book-sort]");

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

function renderShelf(order) {
  shelf.replaceChildren(...sortBooks(books, order).map(createBookCard));
}

sortSelect.addEventListener("change", () => renderShelf(sortSelect.value));

renderShelf(sortSelect.value);

