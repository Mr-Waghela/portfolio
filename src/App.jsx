import Home from "./pages/Home";
import Blog from "./pages/Blog";
import TrustPage from "./pages/TrustPage";
import { useEffect, useLayoutEffect } from "react";
import { trackEvent } from "./utils/analytics";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPortfolio = !path.startsWith("/blogs");

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("portfolio-page-root", isPortfolio);
  }, [isPortfolio]);

  useEffect(() => {
    const handleLinkClick = (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      if (link.protocol === "mailto:") {
        trackEvent("email_click", { page_path: window.location.pathname });
        return;
      }

      if (link.hasAttribute("download")) {
        trackEvent("resume_download", {
          file_name: link.download || link.pathname.split("/").pop(),
        });
        return;
      }

      if (
        (link.protocol === "https:" || link.protocol === "http:") &&
        link.origin !== window.location.origin
      ) {
        trackEvent("outbound_click", {
          link_url: link.href,
          link_text: link.textContent.trim().slice(0, 100),
          link_domain: link.hostname,
        });
      }
    };

    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
  }, []);

  if (path === "/blogs") {
    return <Blog />;
  }

  if (path.startsWith("/blogs/")) {
    const slug = path.slice("/blogs/".length).split("/")[0];
    return <Blog slug={slug} />;
  }

  if (path === "/privacy-policy" || path === "/financial-disclaimer") {
    return <TrustPage slug={path.slice(1)} />;
  }

  return <Home />;
}

export default App;
