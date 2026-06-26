import Header from "./components/Header";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import Pricing from "./components/Pricing";
import SocialProof from "./components/SocialProof";
import Footer from "./components/Footer";
import "./styles/tokens.css";
import "./App.css";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeatureGrid />
        <Pricing />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
