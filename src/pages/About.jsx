function About() {
  return (
    <div style={styles.container}>
      <h1>Tentang Perusahaan</h1>
      <p style={styles.text}>
        MyCompany adalah perusahaan teknologi yang fokus pada pengembangan solusi digital
        modern untuk mendukung transformasi bisnis di era industri 4.0.
      </p>

      <h2>Visi Kami</h2>
      <p style={styles.text}>
        Menjadi perusahaan teknologi terpercaya dan inovatif di tingkat nasional maupun internasional.
      </p>

      <h2>Misi Kami</h2>
      <ul style={styles.list}>
        <li>Menghadirkan produk berkualitas tinggi dan berstandar industri.</li>
        <li>Memberikan pelayanan terbaik kepada pelanggan.</li>
        <li>Mendukung digitalisasi proses bisnis perusahaan.</li>
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
    textAlign: "center",
  },
  text: {
    fontSize: "18px",
    marginBottom: "15px",
  },
  list: {
    textAlign: "left",
    marginTop: "20px",
    fontSize: "18px",
  },
};

export default About;
