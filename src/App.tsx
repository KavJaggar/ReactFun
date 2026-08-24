import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Collections from "./components/Collections";
import Story from "./components/Story";
import Principles from "./components/Principles";
import Journal from "./components/Journal";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Collections />
        <Story />
        <Principles />
        <Journal />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
