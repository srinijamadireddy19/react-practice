import { useState } from "react";
import { navLinks } from "../data";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid #ddd", position: "sticky", top: 0, zIndex: 100 }}>

    
      <div style={{ textAlign: "center", padding: "16px 0 10px", borderBottom: "1px solid #eee" }}>
        <a href="#" style={{ textDecoration: "none", fontSize: "30px", fontWeight: "bold", color: "#111", letterSpacing: "4px" }}>
          MITTE
        </a>
      </div>

    
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "46px" }}>

      
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px" }}>
            ☰
          </button>

    
          <ul style={{ display: "flex", gap: "24px", listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" style={{ fontSize: "13px", fontWeight: "600", color: "#222", textDecoration: "none", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {link}
                </a>
              </li>
            ))}
          </ul>


          <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "16px" }}>
            🔍
          </button>

        </div>


        {searchOpen && (
          <div style={{ padding: "10px 0" }}>
            <input
              type="text"
              placeholder="Search..."
              autoFocus
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "14px" }}
            />
          </div>
        )}

      
        {menuOpen && (
          <ul style={{ listStyle: "none", margin: 0, padding: "10px 0", borderTop: "1px solid #eee" }}>
            {navLinks.map((link) => (
              <li key={link} style={{ padding: "8px 0" }}>
                <a href="#" style={{ fontSize: "14px", color: "#333", textDecoration: "none" }}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

    </header>
  );
}

export default Navbar;
