import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import TrendingPosts from "./components/TrendingPosts";
import FreshStories from "./components/FreshStories";
import LatestArticles from "./components/LatestArticles";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#f5f5f5", minHeight: "100vh" }}>
      <Navbar />
      
      <FreshStories/>
      <LatestArticles/>
      <Footer />
    </div>
  );
}

export default App;