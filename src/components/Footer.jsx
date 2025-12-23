function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2025 MyCompany. All Rights Reserved.</p>
      <p style={styles.text}>Alamat: Jl. Merdeka No. 10, Jakarta, Indonesia</p>

      <div style={styles.social}>
        <a href="#" style={styles.link}>Facebook</a>
        <a href="#" style={styles.link}>Instagram</a>
        <a href="#" style={styles.link}>WhatsApp</a>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "white",
    padding: "25px",
    marginTop: "40px",
    textAlign: "center",
  },
  text: {
    margin: "5px",
    fontSize: "16px",
  },
  social: {
    marginTop: "10px",
  },
  link: {
    margin: "0 10px",
    color: "white",
    textDecoration: "none",
    fontSize: "17px",
  },
};

export default Footer;
