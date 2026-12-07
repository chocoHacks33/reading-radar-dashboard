import { books, formatShelfSnapshot, formatTargetDate, getReadingSummary, percentRead } from "./lib.mjs";

const summary = getReadingSummary(books);

document.querySelector("[data-total-books]").textContent = summary.totalBooks;
document.querySelector("[data-pages-read]").textContent = summary.pagesRead.toLocaleString("en-SG");
document.querySelector("[data-currently-reading]").textContent = summary.currentlyReading;
document.querySelector("[data-completion-rate]").textContent = summary.completionRate + "%";

const shelf = document.querySelector("[data-book-shelf]");
const copyButton = document.querySelector("[data-copy-shelf]");
const copyStatus = document.querySelector("[data-copy-status]");

async function copyShelfSnapshot() {
  const snapshot = formatShelfSnapshot(books);

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(snapshot);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = snapshot;
      textArea.setAttribute("readonly", "");
      textArea.className = "copy-fallback";
      document.body.append(textArea);
      textArea.select();
      const copied = document.execCommand("copy");
      textArea.remove();
      if (!copied) throw new Error("Copy command was unavailable");
    }

    copyStatus.textContent = "Shelf snapshot copied.";
  } catch {
    copyStatus.textContent = "Could not copy the snapshot. Check clipboard permissions and try again.";
  }
}

copyButton.addEventListener("click", copyShelfSnapshot);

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

