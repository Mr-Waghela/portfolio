import { useEffect, useState } from "react";
import BlogHeader from "../components/BlogHeader";
import Footer from "../components/Footer";
import blogData from "../data/blogs";
import { trackEvent } from "../utils/analytics";

const siteUrl = "https://www.chirag-waghela.in";
const blogUrl = `${siteUrl}/blogs`;

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

const getReadTime = (post) => {
  const words = post.content
    .map((block) => block.text || (block.items || []).join(" "))
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
};

const updateMeta = (selector, attribute, value, content) => {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement(attribute === "href" ? "link" : "meta");
    if (attribute === "href") {
      tag.setAttribute("rel", "canonical");
    } else {
      tag.setAttribute("name", value);
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribute, content);
};

const updatePageMetadata = ({ title, description, canonical, image, robots, type }) => {
  document.title = title;
  updateMeta('meta[name="description"]', "content", "description", description);
  updateMeta('meta[name="robots"]', "content", "robots", robots);
  updateMeta('meta[property="og:title"]', "content", "og:title", title);
  updateMeta('meta[property="og:description"]', "content", "og:description", description);
  updateMeta('meta[property="og:type"]', "content", "og:type", type);
  updateMeta('meta[property="og:url"]', "content", "og:url", canonical);
  updateMeta('meta[property="og:image"]', "content", "og:image", image);
  updateMeta('meta[name="twitter:card"]', "content", "twitter:card", "summary_large_image");
  updateMeta('meta[name="twitter:title"]', "content", "twitter:title", title);
  updateMeta('meta[name="twitter:description"]', "content", "twitter:description", description);
  updateMeta('meta[name="twitter:image"]', "content", "twitter:image", image);
  updateMeta('link[rel="canonical"]', "href", "canonical", canonical);
};

function BlogCard({ post }) {
  const handleArticleClick = (event) => {
    const articleUrl = event.currentTarget.href;
    const parameters = {
      article_title: post.title,
      article_slug: post.slug,
      article_url: articleUrl,
    };

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      trackEvent("blog_article_click", parameters);
      return;
    }

    event.preventDefault();
    let hasNavigated = false;
    const navigateToArticle = () => {
      if (!hasNavigated) {
        hasNavigated = true;
        window.location.assign(articleUrl);
      }
    };

    trackEvent("blog_article_click", parameters, navigateToArticle);
    window.setTimeout(navigateToArticle, 1100);
  };

  return (
    <article className="min-w-0 border border-blog-line bg-white">
      <a className="group flex h-full flex-col text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral focus-visible:outline-offset-2" href={`/blogs/${post.slug}`} onClick={handleArticleClick}>
        <div className="aspect-video overflow-hidden bg-[#dce5e7]">
          <img
            src={post.coverImage}
            alt={post.coverImageAlt}
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
          />
        </div>
        <div className="flex flex-1 flex-col items-start p-5">
          <div className="flex w-full items-center justify-between gap-2.5 text-[1.3rem] text-blog-muted">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.index === false && <span className="border border-[#c17a25] px-2 py-1 text-[1.2rem] font-bold text-[#75420b]">Sample</span>}
          </div>
          <h2 className="mb-2.5 mt-3.5 font-display text-[2.4rem] font-semibold leading-tight">{post.title}</h2>
          <p className="mb-5 text-[1.5rem] leading-relaxed text-blog-muted">{post.description}</p>
          <span className="mt-auto text-[1.4rem] font-black text-blog-blue">Read article <span aria-hidden="true">&rarr;</span></span>
        </div>
      </a>
    </article>
  );
}

function BlogIndex() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = [...blogData.posts]
  .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  .filter((post) => {
    const searchable = [post.title, post.description, ...post.tags]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  useEffect(() => {
    updatePageMetadata({
      title: "Blogs | Chirag Waghela",
      description:
        "Explore clear explainers, practical guides, and thoughtful articles across a growing range of topics, all in one place.",
      canonical: blogUrl,
      image: `${siteUrl}${blogData.posts[0]?.coverImage || "/assets/logos/v4.png"}`,
      robots: "index,follow",
      type: "website",
    });
    trackEvent("blog_page_view", {
      page_title: "Blogs | Chirag Waghela",
      page_path: window.location.pathname,
      page_type: "blog_index",
    });
  }, []);

  return (
    <div className="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
      <a className="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral" href="#blog-main">Skip to articles</a>
      <BlogHeader />
      <main className="mx-auto w-full max-w-[1120px] px-6 pt-[100px] max-[600px]:px-[18px]" id="blog-main">
        <section className="max-w-[760px] pb-16 max-[600px]:pb-11" aria-labelledby="blog-title">
          <p className="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">Explore <span className="px-1.5 text-blog-coral" aria-hidden="true">/</span> A growing topic library</p>
          <h1 className="m-0 font-display text-[5.6rem] font-semibold leading-[1.08] max-[800px]:text-[4.6rem] max-[600px]:text-[3.8rem]" id="blog-title">Useful ideas and information, all in one place.</h1>
          <p className="mt-[22px] max-w-[610px] text-[1.9rem] leading-[1.65] text-blog-muted max-[600px]:text-[1.7rem]">
            Find clear explainers, practical guides, and thoughtful reads across
            a growing range of subjects. New topics will be added as the collection grows.
          </p>
        </section>

        <section className="border-t border-blog-line pb-20 pt-[34px]" aria-labelledby="article-list-title">
          <div className="flex items-end justify-between gap-7 max-[600px]:flex-col max-[600px]:items-stretch max-[600px]:gap-5">
            <div>
              <p className="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">Explore the collection</p>
              <h2 className="m-0 font-display text-[3.4rem] font-semibold max-[600px]:text-[3rem]" id="article-list-title">Latest articles</h2>
            </div>
            <div className="w-full max-w-[340px]">
              <label className="mb-[7px] block text-[1.4rem] font-bold text-blog-muted" htmlFor="blog-search">Search articles</label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by topic or keyword"
                className="min-h-[46px] w-full rounded-sm border border-[#87969c] bg-white px-3 py-2.5 text-base text-blog-ink placeholder:text-[#64737a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral"
              />
            </div>
          </div>

          <p className="mb-3.5 mt-[26px] min-h-6 text-[1.4rem] text-blog-muted" aria-live="polite" aria-atomic="true">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
            {normalizedQuery ? " found" : ""}
          </p>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-3 gap-5 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-4">
              {filteredPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <p className="border-t border-blog-line py-[34px] text-blog-muted">No articles match that search. Try another word.</p>
          )}
        </section>
      </main>
    </div>
  );
}

function renderContentBlock(block, index) {
  if (block.type === "link") {
    if (!/^https:\/\/[^\s"'<>]+$/i.test(block.url)) return null;
    return <p className="mb-6" key={`link-${index}`}><a className="text-blog-blue underline underline-offset-4 hover:text-blog-coral" href={block.url} target="_blank" rel="noreferrer noopener">{block.text}</a></p>;
  }
  if (block.type === "code") {
    return <pre className="mb-7 overflow-x-auto rounded-sm bg-blog-ink p-4 font-code text-[1.4rem] leading-relaxed text-white" key={`code-${index}`}><code>{block.text}</code></pre>;
  }
  if (block.type === "heading") {
    const id = block.text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return <h2 className="mb-3.5 mt-[42px] scroll-mt-6 font-display text-[3rem] font-semibold leading-tight text-blog-ink max-[600px]:text-[2.6rem]" id={id} key={`${id}-${index}`}>{block.text}</h2>;
  }
  if (block.type === "list") {
    return <ul className="mb-7 list-disc pl-6" key={`list-${index}`}>{block.items.map((item) => <li className="mb-2.5 list-disc pl-1" key={item}>{item}</li>)}</ul>;
  }
  return <p className="mb-6" key={`paragraph-${index}`}>{block.text}</p>;
}

function BlogArticle({ post }) {
  const relatedPosts = blogData.posts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const articleUrl = `${blogUrl}/${post.slug}`;

  useEffect(() => {
    const pageTitle = `${post.title} | Chirag Waghela Blog`;
    updatePageMetadata({
      title: pageTitle,
      description: post.description,
      canonical: articleUrl,
      image: `${siteUrl}${post.coverImage}`,
      robots: post.index === false ? "noindex,follow" : "index,follow",
      type: "article",
    });
    trackEvent("blog_page_view", {
      page_title: pageTitle,
      page_path: window.location.pathname,
      page_type: "blog_article",
      article_title: post.title,
      article_slug: post.slug,
    });
  }, [articleUrl, post]);

  return (
    <div className="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
      <a className="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral" href="#article-content">Skip to article</a>
      <BlogHeader />
      <main className="mx-auto w-full max-w-[1120px] px-6 pb-1 pt-[100px] max-[600px]:px-[18px]" id="article-content">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 p-0 text-[1.3rem] text-blog-muted">
            <li><a className="text-blog-blue underline underline-offset-4 hover:text-blog-coral" href="/">Portfolio</a><span className="px-2 text-blog-coral">/</span></li>
            <li><a className="text-blog-blue underline underline-offset-4 hover:text-blog-coral" href="/blogs">Blog</a><span className="px-2 text-blog-coral">/</span></li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>

        <article className="blog-article">
          <header className="max-w-[850px] pb-7 pt-16 max-[600px]:pt-11">
            <p className="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">{post.tags.join(" / ")}</p>
            <h1 className="m-0 font-display text-[5rem] font-semibold leading-[1.08] max-[800px]:text-[4.6rem] max-[600px]:text-[3.8rem]">{post.title}</h1>
            <p className="mb-[22px] mt-[18px] text-[2rem] leading-[1.55] text-blog-muted max-[600px]:text-[1.7rem]">{post.description}</p>
            <div className="flex flex-wrap items-center gap-2 text-[1.4rem] leading-relaxed text-[#3e4c53]">
              <span>By {post.author || "Chirag Waghela"}</span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{getReadTime(post)} min read</span>
              {post.index === false && <span className="border border-[#c17a25] px-2 py-1 text-[1.2rem] font-bold text-[#75420b]">Sample article</span>}
            </div>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <p className="mt-2.5 text-[1.3rem] text-blog-muted">
                Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </p>
            )}
          </header>

          <figure className="mx-auto mb-[38px]">
            <img className="block aspect-video max-h-[500px] w-full object-cover" src={post.coverImage} alt={post.coverImageAlt} />
            <figcaption className="mt-2 text-[1.3rem] text-blog-muted">{post.coverImageAlt}</figcaption>
          </figure>

          <div className="mx-auto max-w-[740px] pb-[72px] text-[1.8rem] leading-[1.8] text-[#29353b] max-[600px]:text-[1.7rem]">
            {post.content.map(renderContentBlock)}
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="border-t border-blog-line pb-[76px] pt-9" aria-labelledby="related-articles-title">
            <div className="mb-6">
              <p className="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">Keep reading</p>
              <h2 className="m-0 font-display text-[3.4rem] font-semibold max-[600px]:text-[3rem]" id="related-articles-title">More articles</h2>
            </div>
            <div className="grid grid-cols-2 gap-5 max-[600px]:grid-cols-1 max-[600px]:gap-4">
              {relatedPosts.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function BlogNotFound() {
  useEffect(() => {
    const pageTitle = "Article not found | Chirag Waghela Blog";
    updatePageMetadata({
      title: pageTitle,
      description: "This article could not be found. Browse all articles by Chirag Waghela.",
      canonical: blogUrl,
      image: `${siteUrl}/assets/logos/v4.png`,
      robots: "noindex,follow",
      type: "website",
    });
    trackEvent("blog_page_view", {
      page_title: pageTitle,
      page_path: window.location.pathname,
      page_type: "blog_not_found",
    });
  }, []);

  return (
    <div className="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
      <a className="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral" href="#blog-main">Skip to content</a>
      <BlogHeader />
      <main className="mx-auto flex min-h-[60vh] w-full max-w-[1120px] flex-col items-start justify-center px-6 pt-[100px] max-[600px]:px-[18px]" id="blog-main">
        <p className="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">404 / Not found</p>
        <h1 className="m-0 font-display text-[4.8rem] font-semibold leading-[1.08] max-[600px]:text-[3.8rem]">This article is not here.</h1>
        <p className="mb-6 mt-3.5 text-blog-muted">It may have moved, or the address may be mistyped.</p>
        <a className="font-black text-blog-blue underline underline-offset-4 hover:text-blog-coral" href="/blogs">Browse all articles</a>
      </main>
    </div>
  );
}

export default function Blog({ slug }) {
  const post = blogData.posts.find((item) => item.slug === slug);
  const page = !slug ? <BlogIndex /> : post ? <BlogArticle post={post} /> : <BlogNotFound />;

  return (
    <>
      {page}
      <Footer />
    </>
  );
}