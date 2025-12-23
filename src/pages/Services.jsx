function Services() {
  const services = [
    {
      title: "Pengembangan Website",
      desc: "Membangun website modern, cepat, dan responsif untuk kebutuhan bisnis.",
    },
    {
      title: "Aplikasi Mobile",
      desc: "Membuat aplikasi Android & iOS berbasis flutter dan native.",
    },
    {
      title: "IT Consultant",
      desc: "Menyediakan konsultasi teknologi dan digitalisasi perusahaan.",
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Layanan Kami</h1>

      <div style={styles.cardWrapper}>
        {services.map((service, index) => (
          <div key={index} style={styles.card}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  cardWrapper: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#f7f7f7",
    width: "280px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};

export default Services;
