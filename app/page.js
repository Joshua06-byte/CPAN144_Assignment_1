'use client';
import { useState } from "react";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>My React Assignment</h1>
        <p>Exploring Components, State, Events & Conditional Rendering</p>
      </header>

      {/* Navigation */}
      <nav className="nav">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </nav>

      {/* Page Content */}
      <main className="main">
        {page === "home" && <HomePage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My React Assignment | Built with React</p>
      </footer>
    </div>
  );
}

export default App;


