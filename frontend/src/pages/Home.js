import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      {/* 🌈 Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.title}>📖 Welcome to BookHeaven</h1>
        <p style={styles.subtitle}>
          Discover the joy of reading — your favorite books, all in one place.
        </p>
        <Link to="/catalog" style={styles.button}>
          Explore Collection
        </Link>
      </section>

      {/* 💡 About Section */}
      <section style={styles.about}>
        <h2 style={styles.heading}>Why Choose Us?</h2>
        <p style={styles.text}>
          At BookHeaven, we believe books can change lives.  
          From timeless classics to modern bestsellers, we bring you carefully
          curated collections that inspire and entertain.  
          Join thousands of readers who have found their perfect story here.
        </p>
      </section>

      {/* ❤️ Footer */}
      <footer style={styles.footer}>
        <p>© {new Date().getFullYear()} BookHeaven — Made with ❤️ for book lovers</p>
      </footer>
    </div>
  );
};

/* 🎨 Inline CSS */
const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
    color: "#333",
  },
  hero: {
    background: "linear-gradient(120deg, #a18cd1, #fbc2eb, #f6d365, #fda085)",
    backgroundSize: "400% 400%",
    animation: "gradient 10s ease infinite",
    color: "#fff",
    padding: "120px 20px",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
    textShadow: "2px 2px 5px rgba(0,0,0,0.2)",
  },
  subtitle: {
    fontSize: "1.3rem",
    marginBottom: "25px",
  },
  button: {
    backgroundColor: "#fff",
    color: "#333",
    padding: "12px 30px",
    borderRadius: "30px",
    fontWeight: "bold",
    textDecoration: "none",
    transition: "0.3s",
  },
  about: {
    padding: "60px 20px",
    backgroundColor: "#f9f9f9",
  },
  heading: {
    fontSize: "2rem",
    color: "#444",
    marginBottom: "15px",
  },
  text: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    margin: "0 auto",
    lineHeight: "1.8",
  },
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    padding: "20px",
    marginTop: "40px",
  },
};

export default Home;
