import { books, formatTargetDate, getReadingPace, getReadingSummary, percentRead } from "./lib.mjs";

const summary = getReadingSummary(books);

document.querySelector("[data-total-books]").textContent = summary.totalBooks;
document.querySelector("[data-pages-read]").textContent = summary.pagesRead.toLocaleString("en-SG");
document.querySelector("[data-currently-reading]").textContent = summary.currentlyReading;
document.querySelector("[data-completion-rate]").textContent = summary.completionRate + "%";

const shelf = document.querySelector("[data-book-shelf]");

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

  const pace = getReadingPace(book);
  const paceLabel = document.createElement("p");
  paceLabel.className = `target-pace target-pace--${pace.state}`;
  if (pace.state === "complete") {
    paceLabel.textContent = "Reading complete";
  } else if (pace.state === "overdue") {
    paceLabel.textContent = `${pace.remainingPages.toLocaleString("en-SG")} pages remain · target passed`;
  } else if (pace.state === "no-target") {
    paceLabel.textContent = `${pace.remainingPages.toLocaleString("en-SG")} pages remain · add a target to plan the pace`;
  } else {
    paceLabel.textContent = `${pace.pagesPerDay.toLocaleString("en-SG")} pages/day over the next ${pace.daysAvailable} days`;
  }

  card.append(top, details, progressLabel, progress, target, paceLabel);
  return card;
}

books.forEach((book) => shelf.append(createBookCard(book)));

