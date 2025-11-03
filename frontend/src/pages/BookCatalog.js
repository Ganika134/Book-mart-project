// src/pages/BookCatalog.js
import React, { useState, useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Search behavior:
 *  - Type title or author (case-insensitive)
 *  - Press Enter OR click Search button to filter
 *  - Empty search shows all books
 *  - Search trims whitespace
 */

const BookCatalog = () => {
  const { addToCart } = useContext(CartContext);

  // full 60-book catalog (id, title, author, price)
  const books = useMemo(
    () => [
      { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: "₹499" },
      { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", price: "₹399" },
      { id: 3, title: "1984", author: "George Orwell", price: "₹599" },
      { id: 4, title: "Pride and Prejudice", author: "Jane Austen", price: "₹350" },
      { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger", price: "₹450" },
      { id: 6, title: "Harry Potter and the Sorcerer’s Stone", author: "J.K. Rowling", price: "₹699" },
      { id: 7, title: "The Hobbit", author: "J.R.R. Tolkien", price: "₹550" },
      { id: 8, title: "The Alchemist", author: "Paulo Coelho", price: "₹499" },
      { id: 9, title: "The Da Vinci Code", author: "Dan Brown", price: "₹600" },
      { id: 10, title: "The Lord of the Rings", author: "J.R.R. Tolkien", price: "₹799" },
      { id: 11, title: "Inferno", author: "Dan Brown", price: "₹599" },
      { id: 12, title: "Angels & Demons", author: "Dan Brown", price: "₹620" },
      { id: 13, title: "The Shining", author: "Stephen King", price: "₹700" },
      { id: 14, title: "It", author: "Stephen King", price: "₹750" },
      { id: 15, title: "Gone Girl", author: "Gillian Flynn", price: "₹520" },
      { id: 16, title: "The Silent Patient", author: "Alex Michaelides", price: "₹580" },
      { id: 17, title: "Becoming", author: "Michelle Obama", price: "₹800" },
      { id: 18, title: "Educated", author: "Tara Westover", price: "₹650" },
      { id: 19, title: "Sapiens", author: "Yuval Noah Harari", price: "₹899" },
      { id: 20, title: "Homo Deus", author: "Yuval Noah Harari", price: "₹950" },
      { id: 21, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: "₹400" },
      { id: 22, title: "Think and Grow Rich", author: "Napoleon Hill", price: "₹350" },
      { id: 23, title: "The Power of Habit", author: "Charles Duhigg", price: "₹599" },
      { id: 24, title: "Atomic Habits", author: "James Clear", price: "₹499" },
      { id: 25, title: "Deep Work", author: "Cal Newport", price: "₹550" },
      { id: 26, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", price: "₹650" },
      { id: 27, title: "Everything is F*cked", author: "Mark Manson", price: "₹620" },
      { id: 28, title: "Ikigai", author: "Héctor García", price: "₹499" },
      { id: 29, title: "Man’s Search for Meaning", author: "Viktor Frankl", price: "₹550" },
      { id: 30, title: "Can’t Hurt Me", author: "David Goggins", price: "₹699" },
      { id: 31, title: "The 5 AM Club", author: "Robin Sharma", price: "₹599" },
      { id: 32, title: "Who Will Cry When You Die", author: "Robin Sharma", price: "₹399" },
      { id: 33, title: "The Monk Who Sold His Ferrari", author: "Robin Sharma", price: "₹499" },
      { id: 34, title: "Life’s Amazing Secrets", author: "Gaur Gopal Das", price: "₹399" },
      { id: 35, title: "The Psychology of Money", author: "Morgan Housel", price: "₹499" },
      { id: 36, title: "Zero to One", author: "Peter Thiel", price: "₹650" },
      { id: 37, title: "The Lean Startup", author: "Eric Ries", price: "₹600" },
      { id: 38, title: "Start with Why", author: "Simon Sinek", price: "₹550" },
      { id: 39, title: "Leaders Eat Last", author: "Simon Sinek", price: "₹590" },
      { id: 40, title: "Drive", author: "Daniel Pink", price: "₹560" },
      { id: 41, title: "Grit", author: "Angela Duckworth", price: "₹599" },
      { id: 42, title: "Outliers", author: "Malcolm Gladwell", price: "₹620" },
      { id: 43, title: "Blink", author: "Malcolm Gladwell", price: "₹580" },
      { id: 44, title: "David and Goliath", author: "Malcolm Gladwell", price: "₹590" },
      { id: 45, title: "The Tipping Point", author: "Malcolm Gladwell", price: "₹570" },
      { id: 46, title: "The Art of War", author: "Sun Tzu", price: "₹350" },
      { id: 47, title: "Meditations", author: "Marcus Aurelius", price: "₹399" },
      { id: 48, title: "The 48 Laws of Power", author: "Robert Greene", price: "₹899" },
      { id: 49, title: "The Laws of Human Nature", author: "Robert Greene", price: "₹999" },
      { id: 50, title: "Mastery", author: "Robert Greene", price: "₹850" },
      { id: 51, title: "Ego is the Enemy", author: "Ryan Holiday", price: "₹550" },
      { id: 52, title: "The Obstacle is the Way", author: "Ryan Holiday", price: "₹570" },
      { id: 53, title: "Stillness is the Key", author: "Ryan Holiday", price: "₹580" },
      { id: 54, title: "Courage is Calling", author: "Ryan Holiday", price: "₹600" },
      { id: 55, title: "Discipline is Destiny", author: "Ryan Holiday", price: "₹620" },
      { id: 56, title: "Greenlights", author: "Matthew McConaughey", price: "₹650" },
      { id: 57, title: "Be Obsessed or Be Average", author: "Grant Cardone", price: "₹550" },
      { id: 58, title: "10X Rule", author: "Grant Cardone", price: "₹600" },
      { id: 59, title: "Crushing It!", author: "Gary Vaynerchuk", price: "₹620" },
      { id: 60, title: "Jab, Jab, Jab, Right Hook", author: "Gary Vaynerchuk", price: "₹650" },
    ],
    []
  );

  // searchTerm is the controlled value of the input
  const [searchTerm, setSearchTerm] = useState("");
  // filtered list shown on page (updated on submit)
  const [results, setResults] = useState(books);

  // handle user typing AND pressing Enter
  const onInputChange = (e) => setSearchTerm(e.target.value);

  const performSearch = (term) => {
    const q = term.trim().toLowerCase();
    if (!q) {
      setResults(books);
      return;
    }
    const filtered = books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
    );
    setResults(filtered);
  };

  // call when user clicks Search or presses Enter
  const onSearchSubmit = (e) => {
    if (e) e.preventDefault();
    performSearch(searchTerm);
  };

  // optional: support instant search as you type (uncomment to enable)
  // useEffect(() => { performSearch(searchTerm); }, [searchTerm]);

  const handleAdd = (book) => {
    addToCart(book);
    toast.success(`✅ ${book.title} by ${book.author} (${book.price}) added!`, {
      position: "top-center",
      autoClose: 1600,
    });
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>📚 Explore Our Book Catalog</h1>

      {/* Search form (Enter or Search button) */}
      <form onSubmit={onSearchSubmit} style={styles.searchForm}>
        <input
          aria-label="Search books by title or author"
          value={searchTerm}
          onChange={onInputChange}
          placeholder="🔎 Search books by title or author..."
          style={styles.searchInput}
        />
        <button type="submit" style={styles.searchBtn}>Search</button>
        <button
          type="button"
          style={styles.clearBtn}
          onClick={() => { setSearchTerm(""); setResults(books); }}
        >
          Clear
        </button>
      </form>

      {/* Showing results count */}
      <p style={styles.countText}>
        Showing {results.length} of {books.length}
      </p>

      {/* Grid */}
      <div style={styles.grid}>
        {results.length === 0 ? (
          <div style={styles.noResult}>No books found. Try another title or author.</div>
        ) : (
          results.map((book) => (
            <div key={book.id} style={styles.card}>
              <h3 style={styles.title}>{book.title}</h3>
              <p style={styles.author}>by {book.author}</p>
              <p style={styles.price}>{book.price}</p>
              <button
                onClick={() => handleAdd(book)}
                style={styles.addBtn}
                onMouseOver={(e) => (e.target.style.background = "#0056b3")}
                onMouseOut={(e) => (e.target.style.background = "#007bff")}
              >
                🛒 Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ---- inline styles ---- */
const styles = {
  page: { padding: 24, textAlign: "center", fontFamily: "Poppins, sans-serif" },
  h1: { fontSize: 36, marginBottom: 18, color: "#222" },
  searchForm: {
    display: "flex",
    justifyContent: "center",
    gap: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  searchInput: {
    width: 420,
    maxWidth: "70%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "2px solid #243B55",
    fontSize: 16,
    outline: "none",
  },
  searchBtn: {
    background: "#f1c40f",
    border: "none",
    padding: "10px 16px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "700",
  },
  clearBtn: {
    background: "#e0e0e0",
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer",
  },
  countText: { color: "#444", marginBottom: 12 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 20,
    alignItems: "start",
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    textAlign: "left",
  },
  title: { color: "#0b5ed7", fontSize: 18, marginBottom: 6 },
  author: { color: "#444", marginBottom: 8 },
  price: { fontWeight: 700, marginBottom: 12 },
  addBtn: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer",
  },
  noResult: { padding: 30, color: "#777" },
};

export default BookCatalog;
