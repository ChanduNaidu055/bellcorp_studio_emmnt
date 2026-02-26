import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      <h3 style={styles.logo}>Bellcorp Studio</h3>

      <div style={styles.hamburger} onClick={() => setOpen(!open)}>
        ☰
      </div>

      <div className={`nav-links ${open ? "show" : ""}`} style={styles.links}>
        <Link style={styles.link} to="/">
          Events
        </Link>
        <Link style={styles.link} to="/dashboard">
          Dashboard
        </Link>

        {!token ? (
          <Link
            style={{ ...styles.link, color: "red", cursor: "pointer" }}
            to="/login"
          >
            Login
          </Link>
        ) : (
          <span
            style={{ ...styles.link, cursor: "pointer", color: "red" }}
            onClick={handleLogout}
          >
            Logout
          </span>
        )}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    background: "linear-gradient(to right, #020024, #090979, #00D4FF)",
    color: "white",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    position: "relative",
    fontFamily: "JetBrains Mono",
    fontSize: "26px",
    height: "45px",
    fontWeight: "bold",
  },

  logo: {
    margin: 0,
    fontWeight: "600",
  },

  hamburger: {
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
  },

  links: {
    display: "flex",
    gap: "15px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },

  showMenu: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    marginTop: "10px",
  },
};
