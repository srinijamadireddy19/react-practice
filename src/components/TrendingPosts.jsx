import { trendingPosts } from "../data";

function TrendingPosts() {
  const featured = trendingPosts.find((p) => p.featured);
  const smallPosts = trendingPosts.filter((p) => !p.featured);

  return (
    <section style={{ padding: "40px 0", background: "#fafafa" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

        <h2 style={sectionTitleStyle}>Trending Posts</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

          {/* Big featured post */}
          <div style={{ position: "relative", borderRadius: "6px", overflow: "hidden" }}>
            <img src={featured.img} alt={featured.title} style={{ width: "100%", height: "360px", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent)" }} />
            <div style={{ position: "absolute", bottom: "20px", left: "20px", right: "20px", color: "#fff" }}>
              <span style={categoryBadgeStyle}>{featured.category}</span>
              <h3 style={{ margin: "8px 0 4px", fontSize: "20px" }}>
                <a href="#" style={{ color: "#fff", textDecoration: "none" }}>{featured.title}</a>
              </h3>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.75)", margin: 0 }}>
                {featured.date} · {featured.comments} comments
              </p>
            </div>
          </div>

          {/* 2x2 grid of small posts */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {smallPosts.map((post) => (
              <div key={post.id} style={{ background: "#fff", borderRadius: "6px", overflow: "hidden", boxShadow: "0 1px 5px rgba(0,0,0,0.08)" }}>
                <img src={post.img} alt={post.title} style={{ width: "100%", height: "120px", objectFit: "cover" }} />
                <div style={{ padding: "10px" }}>
                  <a href="#" style={categoryLinkStyle}>{post.category}</a>
                  <h4 style={{ fontSize: "13px", margin: "5px 0 4px", lineHeight: "1.4", color: "#111" }}>
                    <a href="#" style={{ color: "inherit", textDecoration: "none" }}>{post.title}</a>
                  </h4>
                  <p style={{ fontSize: "11px", color: "#888", margin: 0 }}>by {post.author} · {post.date}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

const sectionTitleStyle = {
  textAlign: "center", fontSize: "24px", fontWeight: "bold",
  marginBottom: "24px", borderBottom: "3px solid #c0392b",
  display: "inline-block", paddingBottom: "6px"
};

const categoryBadgeStyle = {
  background: "#c0392b", color: "#fff", fontSize: "11px",
  fontWeight: "bold", padding: "2px 10px", borderRadius: "3px"
};

const categoryLinkStyle = {
  color: "#c0392b", fontSize: "11px", fontWeight: "bold",
  textTransform: "uppercase", textDecoration: "none", letterSpacing: "0.5px"
};

export default TrendingPosts;
