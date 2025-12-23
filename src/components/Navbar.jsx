import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MyCompany</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>Tentang</Link>
        <Link to="/services" style={styles.link}>Layanan</Link>
        <Link to="/contact" style={styles.link}>Kontak</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#222",
    color: "white",
  },
  link: {
    marginLeft: "20px",
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
  },
  logo: {
    margin: 0,
  },
};

export default Navbar;
