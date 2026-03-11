function Footer() {
  return (
    <footer style={{ background: "#111", color: "#fff", padding: "36px 20px", textAlign: "center" }}>

      <h2 style={{ fontSize: "32px", fontWeight: "bold", letterSpacing: "4px", margin: "0 0 8px" }}>
        MITTE
      </h2>

      <p style={{ color: "#777", fontSize: "13px", marginBottom: "18px" }}>
        © Copyright 2024 – All rights reserved.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
        {["Facebook", "Twitter", "LinkedIn", "Instagram"].map((name) => (
          <a key={name} href="#" style={{
            color: "#aaa", fontSize: "13px", textDecoration: "none",
            padding: "6px 12px", border: "1px solid #333", borderRadius: "3px"
          }}>
            {name}
          </a>
        ))}
      </div>

    </footer>
  );
}

export default Footer;
