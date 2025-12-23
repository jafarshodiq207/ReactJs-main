import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Pesan terkirim!\nNama: ${name}\nEmail: ${email}\nPesan: ${message}`);

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h1>Kontak Kami</h1>
      <p>Silakan tinggalkan pesan melalui formulir di bawah ini:</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="email"
          placeholder="Alamat Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <textarea
          placeholder="Pesan"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
          required
        ></textarea>

        <button type="submit" style={styles.button}>Kirim Pesan</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "350px",
    margin: "auto",
    marginTop: "20px",
  },
  input: {
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid gray",
  },
  textarea: {
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid gray",
    minHeight: "120px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Contact;
