export const books = [
  {
    title: "Braiding Sweetgrass",
    author: "Robin Wall Kimmerer",
    genre: "Nature",
    format: "Print",
    status: "Reading",
    pages: 408,
    pagesRead: 260,
    targetDate: "2026-12-18",
  },
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    genre: "Fiction",
    format: "Ebook",
    status: "Reading",
    pages: 416,
    pagesRead: 144,
    targetDate: "2026-12-27",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    genre: "Design",
    format: "Print",
    status: "Finished",
    pages: 368,
    pagesRead: 368,
    targetDate: "2026-11-30",
  },
  {
    title: "A Psalm for the Wild-Built",
    author: "Becky Chambers",
    genre: "Science fiction",
    format: "Audio",
    status: "Finished",
    pages: 160,
    pagesRead: 160,
    targetDate: "2026-11-22",
  },
  {
    title: "The Art Thief",
    author: "Michael Finkel",
    genre: "History",
    format: "Ebook",
    status: "Queued",
    pages: 240,
    pagesRead: 0,
    targetDate: "2027-01-10",
  },
  {
    title: "The Creative Act",
    author: "Rick Rubin",
    genre: "Creativity",
    format: "Audio",
    status: "Queued",
    pages: 432,
    pagesRead: 0,
    targetDate: "2027-01-25",
  },
];

export function percentRead(book) {
  if (!Number.isFinite(book.pages) || book.pages <= 0) return 0;
  const pagesRead = Number.isFinite(book.pagesRead) ? book.pagesRead : 0;
  return Math.round(Math.min(1, Math.max(0, pagesRead / book.pages)) * 100);
}

export function formatShelfSnapshot(items, locale = "en-SG") {
  const summary = getReadingSummary(items);
  const totalPages = items.reduce((total, book) => total + Math.max(0, book.pages || 0), 0);
  const number = new Intl.NumberFormat(locale);
  const lines = items.map(
    (book) =>
      `- ${book.title} — ${number.format(Math.max(0, book.pagesRead || 0))}/${number.format(Math.max(0, book.pages || 0))} pages (${percentRead(book)}%) · ${book.status} · target ${formatTargetDate(book.targetDate, locale)}`,
  );

  return [
    "Reading Radar snapshot",
    `${summary.totalBooks} ${summary.totalBooks === 1 ? "book" : "books"} · ${number.format(summary.pagesRead)} of ${number.format(totalPages)} pages read`,
    "",
    ...lines,
  ].join("\n");
}

export function getReadingSummary(items) {
  const finished = items.filter((book) => book.status === "Finished").length;

  return {
    totalBooks: items.length,
    pagesRead: items.reduce((total, book) => total + Math.max(0, book.pagesRead || 0), 0),
    currentlyReading: items.filter((book) => book.status === "Reading").length,
    completionRate: items.length ? Math.round((finished / items.length) * 100) : 0,
  };
}

export function formatTargetDate(value, locale = "en-SG") {
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) return "No target date";
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return "No target date";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

