const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "fiction", price: 12 },
  { title: "A Brief History of Time", author: "Stephen Hawking", genre: "science", price: 18 },
  { title: "Harry Potter", author: "J.K. Rowling", genre: "fantasy", price: 15 },
  { title: "Sapiens", author: "Yuval Noah Harari", genre: "non-fiction", price: 20 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "fantasy", price: 14 },
  { title: "Atomic Habits", author: "James Clear", genre: "non-fiction", price: 16 },
];

const bookList = document.getElementById("bookList");
const genreFilter = document.getElementById("genreFilter");
const authorFilter = document.getElementById("authorFilter");

function displayBooks(list) {
  if (!bookList) return;
  bookList.innerHTML = "";
  list.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Genre:</strong> ${book.genre}</p>
      <p><strong>Price:</strong> $${book.price}</p>
    `;
    bookList.appendChild(div);
  });
}

if (bookList) {
  displayBooks(books);
  genreFilter.addEventListener("change", filterBooks);
  authorFilter.addEventListener("input", filterBooks);
}

function filterBooks() {
  const genre = genreFilter.value;
  const author = authorFilter.value.toLowerCase();
  const filtered = books.filter(book =>
    (genre === "all" || book.genre === genre) &&
    book.author.toLowerCase().includes(author)
  );
  displayBooks(filtered);
}

const results = document.getElementById("results");
const searchBox = document.getElementById("searchBox");
const filterGenre = document.getElementById("filterGenre");
const priceRange = document.getElementById("priceRange");

function showResults(list) {
  if (!results) return;
  results.innerHTML = "";
  if (list.length === 0) {
    results.innerHTML = "<p>No books found.</p>";
    return;
  }
  list.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Genre:</strong> ${book.genre}</p>
      <p><strong>Price:</strong> $${book.price}</p>
    `;
    results.appendChild(div);
  });
}

function applyFilters() {
  const keyword = searchBox.value.toLowerCase();
  const genre = filterGenre.value;
  const maxPrice = parseFloat(priceRange.value);
  const filtered = books.filter(book => {
    const matchTitle = book.title.toLowerCase().includes(keyword);
    const matchGenre = genre === "all" || book.genre === genre;
    const matchPrice = isNaN(maxPrice) || book.price <= maxPrice;
    return matchTitle && matchGenre && matchPrice;
  });
  showResults(filtered);
}

if (results) {
  showResults(books);
  searchBox.addEventListener("input", applyFilters);
  filterGenre.addEventListener("change", applyFilters);
  priceRange.addEventListener("input", applyFilters);
}