import Home from "./pages/Home";
import Blog from "./pages/Blog";
import { useLayoutEffect } from "react";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPortfolio = !path.startsWith("/blogs");

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("portfolio-page-root", isPortfolio);
  }, [isPortfolio]);

  if (path === "/blogs") {
    return <Blog />;
  }

  if (path.startsWith("/blogs/")) {
    const slug = path.slice("/blogs/".length).split("/")[0];
    return <Blog slug={slug} />;
  }

  return <Home />;
}

export default App;
