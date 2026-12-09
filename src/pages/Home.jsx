import Loader from "../components/Loader";
import Header from "../components/Header";
import Banner from "../components/Banner";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "../App.css";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      disable: "mobile",
    });

    const scrollToHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target) {
        return;
      }

      window.requestAnimationFrame(() => {
        const header = document.querySelector(".navbar-fixed-top");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const top =
          window.scrollY + target.getBoundingClientRect().top - headerHeight + 2;

        window.scrollTo({ top, behavior: "smooth" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div className="portfolio-page">
      <Loader />
      <Header />
      <main id="main-content">
        <Banner />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
