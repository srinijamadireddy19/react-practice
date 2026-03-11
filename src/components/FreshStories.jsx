import { freshStories } from "../data";

function FreshStories() {
  return (
    <section style={{ padding: "40px 0" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

        <h2 style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
          Fresh Stories
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "22px" }}>
          {freshStories.map((post) => (
            <div key={post.id} style={{ background: "#fff", borderRadius: "6px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}>

              <img src={post.img} alt={post.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />

              <div style={{ padding: "16px" }}>
                <a href="#" style={{ color: "#c0392b", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", textDecoration: "none" }}>
                  {post.category}
                </a>

                <h3 style={{ fontSize: "16px", margin: "7px 0 5px", lineHeight: "1.4", color: "#111" }}>
                  <a href="#" style={{ color: "inherit", textDecoration: "none" }}>{post.title}</a>
                </h3>

                <p style={{ fontSize: "12px", color: "#888", margin: "0 0 10px" }}>
                  {post.date} · {post.comments} comments · by {post.author}
                </p>

                <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.6", margin: "0 0 12px" }}>
                  {post.excerpt}
                </p>

                <a href="#" style={{ color: "#c0392b", fontSize: "13px", fontWeight: "bold", textDecoration: "none" }}>
                  Read More →
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FreshStories;
