import { useEffect } from "react";
import BlogHeader from "../components/BlogHeader";
import Footer from "../components/Footer";
import trustPages from "../data/trustPages.json";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export default function TrustPage({ slug }) {
  const page = trustPages[slug];

  useEffect(() => {
    if (!page) {
      return;
    }

    document.title = `${page.title} | Chirag Waghela`;
  }, [page]);

  if (!page) {
    return null;
  }

  return (
    <div className="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
      <a
        className="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral"
        href="#trust-content"
      >
        Skip to content
      </a>
      <BlogHeader />
      <main
        className="mx-auto min-h-[65vh] w-full max-w-[900px] px-6 pb-16 pt-[112px] max-[600px]:px-[18px]"
        id="trust-content"
      >
        <h1 className="mb-3.5 font-display text-[4.8rem] font-semibold leading-tight max-[600px]:text-[3.8rem]">
          {page.title}
        </h1>
        <p className="mb-8 text-[1.4rem] text-blog-muted">
          Last updated: {formatDate(page.lastUpdated)}
        </p>
        <div className="space-y-8 text-[1.7rem] leading-[1.75] text-[#29353b]">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-2 font-display text-[2.4rem] font-semibold text-blog-ink">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p className="mb-3" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          {slug === "privacy-policy" && (
            <p>
              Questions about privacy? Contact{" "}
              <a
                className="text-blog-blue underline underline-offset-4 hover:text-blog-coral"
                href="mailto:chirag.waghela7594@gmail.com"
              >
                chirag.waghela7594@gmail.com
              </a>
              .
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
