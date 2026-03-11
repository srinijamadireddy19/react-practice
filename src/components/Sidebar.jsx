import { useState } from "react";
import { categories, instagramImgs, latestStories } from "../data";

function Sidebar() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe() {
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

      {/* Social Links */}
      <div style={widgetStyle}>
        {[
          { name: "Facebook", color: "#3b5998", followers: "25k likes" },
          { name: "Twitter", color: "#1da1f2", followers: "31k followers" },
          { name: "Instagram", color: "#c13584", followers: "31k followers" },
        ].map((s) => (
          <a key={s.name} href="#" style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "10px 12px", background: "#f5f5f5", borderRadius: "4px",
            marginBottom: "8px", textDecoration: "none", color: s.color, fontWeight: "bold", fontSize: "13px"
          }}>
            <span>{s.name}</span>
            <span style={{ color: "#888", fontWeight: "normal", fontSize: "12px" }}>{s.followers}</span>
          </a>
        ))}
      </div>

      {/* Categories */}
      <div style={widgetStyle}>
        <h3 style={widgetTitleStyle}>Categories</h3>
        {categories.map((cat) => (
          <a key={cat.name} href="#" style={{
            display: "flex", justifyContent: "space-between", padding: "9px 0",
            borderBottom: "1px solid #eee", textDecoration: "none", color: "#333", fontSize: "14px"
          }}>
            <span>{cat.name}</span>
            <span style={{ background: "#eee", borderRadius: "10px", padding: "1px 8px", fontSize: "12px", color: "#777" }}>
              {cat.count}
            </span>
          </a>
        ))}
      </div>

      {/* Newsletter */}
      <div style={{ ...widgetStyle, background: "#111", color: "#fff" }}>
        <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>Join Our Newsletter</h3>
        <p style={{ fontSize: "13px", color: "#aaa", marginBottom: "14px" }}>
          Sign up to receive the latest news.
        </p>
        {subscribed ? (
          <p style={{ color: "#6fcf97", fontWeight: "bold" }}>✓ Subscribed!</p>
        ) : (
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              style={{ width: "100%", padding: "9px 12px", borderRadius: "4px", border: "none", fontSize: "13px", marginBottom: "8px", boxSizing: "border-box" }}
            />
            <button
              onClick={handleSubscribe}
              style={{ width: "100%", padding: "9px", background: "#c0392b", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
            >
              Subscribe
            </button>
          </div>
        )}
      </div>

      {/* Instagram Grid */}
      <div style={widgetStyle}>
        <h3 style={widgetTitleStyle}>Instagram</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "5px" }}>
          {instagramImgs.map((src, i) => (
            <a key={i} href="#">
              <img src={src} alt="" style={{ width: "100%", height: "70px", objectFit: "cover", display: "block", borderRadius: "3px" }} />
            </a>
          ))}
        </div>
      </div>

      {/* Latest Stories */}
      <div style={widgetStyle}>
        <h3 style={widgetTitleStyle}>Latest Stories</h3>
        {latestStories.map((story, i) => (
          <div key={i} style={{ paddingBottom: "12px", marginBottom: "12px", borderBottom: i < latestStories.length - 1 ? "1px solid #eee" : "none" }}>
            <a href="#" style={{ color: "#c0392b", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", textDecoration: "none" }}>
              {story.category}
            </a>
            <h4 style={{ fontSize: "14px", margin: "4px 0 3px", color: "#111", lineHeight: "1.4" }}>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>{story.title}</a>
            </h4>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>
              {story.date} · {story.comments} comments
            </p>
          </div>
        ))}
      </div>

    </aside>
  );
}

const widgetStyle = {
  background: "#fff",
  borderRadius: "6px",
  padding: "18px",
  boxShadow: "0 1px 5px rgba(0,0,0,0.07)"
};

const widgetTitleStyle = {
  fontSize: "17px",
  fontWeight: "bold",
  margin: "0 0 12px",
  paddingBottom: "8px",
  borderBottom: "2px solid #c0392b"
};

export default Sidebar;
