import { useState } from "react";
import { latestArticles } from "../data";
import Sidebar from "./Sidebar";

function LatestArticles() {
  const [visibleCount, setVisibleCount] = useState(3);

  const widePost = latestArticles[0];
  const listPosts = latestArticles.slice(1, visibleCount + 1);

  return (
    <section style={{ padding: "40px 0", background: "#f5f5f5" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Latest Articles</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "28px" }}>

          
          <div>

            
            <div style={{ background: "#fff", borderRadius: "6px", overflow: "hidden", marginBottom: "18px", boxShadow: "0 1px 5px rgba(0,0,0,0.07)" }}>
              <img src={widePost.img} alt={widePost.title} style={{ width: "100%", height: "240px", objectFit: "cover" }} />
              <div style={{ padding: "18px" }}>
                <a href="#" style={categoryLinkStyle}>{widePost.category}</a>
                <h3 style={{ fontSize: "20px", margin: "8px 0 5px", color: "#111" }}>
                  <a href="#" style={{ color: "inherit", textDecoration: "none" }}>{widePost.title}</a>
                </h3>
                <p style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>
                  {widePost.date} · {widePost.comments} comments · by {widePost.author}
                </p>
                <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.7", marginBottom: "14px" }}>
                  {widePost.excerpt}
                </p>
                <a href="#" style={readMoreStyle}>Read More →</a>
              </div>
            </div>

            
            {listPosts.map((post) => (
              <div key={post.id} style={{
                background: "#fff", borderRadius: "6px", overflow: "hidden",
                marginBottom: "14px", display: "grid", gridTemplateColumns: "180px 1fr",
                boxShadow: "0 1px 5px rgba(0,0,0,0.07)"
              }}>
                <img src={post.img} alt={post.title} style={{ width: "100%", height: "130px", objectFit: "cover" }} />
                <div style={{ padding: "14px" }}>
                  <a href="#" style={categoryLinkStyle}>{post.category}</a>
                  <h3 style={{ fontSize: "15px", margin: "6px 0 4px", color: "#111", lineHeight: "1.4" }}>
                    <a href="#" style={{ color: "inherit", textDecoration: "none" }}>{post.title}</a>
                  </h3>
                  <p style={{ fontSize: "12px", color: "#888", marginBottom: "8px" }}>
                    {post.date} · {post.comments} comments · by {post.author}
                  </p>
                  <p style={{ fontSize: "13px", color: "#666", lineHeight: "1.6", marginBottom: "10px" }}>
                    {post.excerpt}
                  </p>
                  <a href="#" style={readMoreStyle}>Read More →</a>
                </div>
              </div>
            ))}

            
            {visibleCount + 1 < latestArticles.length && (
              <div style={{ textAlign: "center", marginTop: "18px" }}>
                <button
                  onClick={() => setVisibleCount(visibleCount + 2)}
                  style={{
                    padding: "11px 32px", background: "#111", color: "#fff", border: "none",
                    borderRadius: "4px", fontWeight: "bold", cursor: "pointer",
                    fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px"
                  }}
                >
                  Load More
                </button>
              </div>
            )}

          </div>

          
          <Sidebar />

        </div>
      </div>
    </section>
  );
}

const categoryLinkStyle = {
  color: "#c0392b", fontSize: "11px", fontWeight: "bold",
  textTransform: "uppercase", textDecoration: "none", letterSpacing: "0.5px"
};

const readMoreStyle = {
  color: "#c0392b", fontSize: "13px", fontWeight: "bold", textDecoration: "none"
};

export default LatestArticles;
