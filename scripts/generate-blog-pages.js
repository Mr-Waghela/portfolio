const fs = require("fs");
const path = require("path");

const siteUrl = "https://www.chirag-waghela.in";
const projectRoot = path.resolve(__dirname, "..");
const buildDirectory = path.join(projectRoot, "build");
const templatePath = path.join(buildDirectory, "index.html");
const blogDirectory = path.join(projectRoot, "src", "data", "blogs");
const trustPages = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "src", "data", "trustPages.json"), "utf8")
);
const blogFiles = fs.readdirSync(blogDirectory).filter((file) => file.endsWith(".json")).sort();
const blogData = {
  posts: blogFiles.flatMap((file) =>
    JSON.parse(fs.readFileSync(path.join(blogDirectory, file), "utf8"))
  ),
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function setMeta(html, attribute, key, content) {
  const tagPattern = /<meta\b[^>]*>/gi;
  const keyPattern = new RegExp(
    `\\b${attribute}\\s*=\\s*(["'])${key}\\1`,
    "i"
  );
  const retainedTags = [];
  let match;

  while ((match = tagPattern.exec(html)) !== null) {
    if (!keyPattern.test(match[0])) {
      retainedTags.push(match[0]);
    }
  }

  html = html.replace(tagPattern, "");
  const headEnd = html.indexOf("</head>");
  if (headEnd === -1) {
    throw new Error("Could not find </head> in the CRA HTML template.");
  }

  const tags = retainedTags.join("");
  const newTag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`;
  return `${html.slice(0, headEnd)}${tags}${newTag}\n${html.slice(headEnd)}`;
}

function setCanonical(html, url) {
  html = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "");
  const headEnd = html.indexOf("</head>");
  if (headEnd === -1) {
    throw new Error("Could not find </head> in the CRA HTML template.");
  }

  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />\n`;
  return `${html.slice(0, headEnd)}${tag}${html.slice(headEnd)}`;
}

function setStructuredData(html, data) {
  html = html.replace(
    /<script\b[^>]*data-blog-schema[^>]*>[\s\S]*?<\/script>/gi,
    ""
  );
  const headEnd = html.indexOf("</head>");
  if (headEnd === -1) {
    throw new Error("Could not find </head> in the CRA HTML template.");
  }

  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const tag = `<script type="application/ld+json" data-blog-schema>${json}</script>\n`;
  return `${html.slice(0, headEnd)}${tag}${html.slice(headEnd)}`;
}

function setRootContent(html, content) {
  const rootPattern = /<div id="root"><\/div>/;
  if (!rootPattern.test(html)) {
    throw new Error("Could not find the CRA root element in the HTML template.");
  }
  return html.replace(rootPattern, `<div id="root">${content}</div>`);
}

function setTitle(html, title) {
  const titleTag = `<title>${escapeHtml(title)}</title>`;
  if (/<title\b[^>]*>[\s\S]*?<\/title>/i.test(html)) {
    return html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, titleTag);
  }

  const headEnd = html.indexOf("</head>");
  return `${html.slice(0, headEnd)}${titleTag}\n${html.slice(headEnd)}`;
}

function preparePage({ title, description, canonical, image, type, robots, schema, rootContent }) {
  let html = fs.readFileSync(templatePath, "utf8");
  html = setTitle(html, title);
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "name", "robots", robots);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:type", type);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "name", "twitter:image", image);
  html = setCanonical(html, canonical);
  html = setStructuredData(html, schema);
  return setRootContent(html, rootContent);
}

function toIsoDate(value) {
  return new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10);
}

function formatDisplayDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}T00:00:00Z`));
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderBlogHeader() {
  return `<header class="fixed inset-x-0 top-0 z-[99] border-b border-[#f3f3f3] bg-white px-5 font-sans">
    <nav class="mx-auto flex h-[71px] w-full max-w-[1220px] items-center justify-between" aria-label="Blog navigation">
      <a href="/" class="group relative flex h-[50px] w-[50px] shrink-0 items-center justify-center border-[5px] border-black transition-transform duration-500 hover:-rotate-90" aria-label="Portfolio home"><span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[1.3rem] font-bold text-black transition-transform duration-500 group-hover:rotate-90">CW</span></a>
      <a href="/" class="px-2.5 py-2.5 text-[1.1rem] font-bold uppercase tracking-[2px] text-blog-ink">Portfolio</a>
    </nav>
  </header>`;
}

function renderSiteFooter() {
  return `<footer class="site-footer border-t border-blog-line bg-white">
    <div class="site-footer__inner">
      <nav class="footer-nav" aria-label="Site information">
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/financial-disclaimer">Financial Disclaimer</a>
        <a href="/blogs">Blog</a>
      </nav>
      <p class="footer-text">&copy; ${new Date().getFullYear()} Chirag Waghela</p>
    </div>
  </footer>`;
}

function renderTrustPage(page) {
  const sections = page.sections.map((section) => `<section>
    <h2 class="mb-2 font-display text-[2.4rem] font-semibold text-blog-ink">${escapeHtml(section.heading)}</h2>
    ${section.paragraphs.map((paragraph) => `<p class="mb-3">${escapeHtml(paragraph)}</p>`).join("")}
  </section>`).join("");

  return `<div class="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
    <a class="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral" href="#trust-content">Skip to content</a>
    ${renderBlogHeader()}
    <main class="mx-auto min-h-[65vh] w-full max-w-[900px] px-6 pb-16 pt-[112px] max-[600px]:px-[18px]" id="trust-content">
      <h1 class="mb-3.5 font-display text-[4.8rem] font-semibold leading-tight max-[600px]:text-[3.8rem]">${escapeHtml(page.title)}</h1>
      <p class="mb-8 text-[1.4rem] text-blog-muted">Last updated: ${escapeHtml(formatDisplayDate(page.lastUpdated))}</p>
      <div class="space-y-8 text-[1.7rem] leading-[1.75] text-[#29353b]">${sections}</div>
    </main>
    ${renderSiteFooter()}
  </div>`;
}

function renderBlogIndex() {
  const cards = blogData.posts.map((post) => `<article class="min-w-0 border border-blog-line bg-white">
    <a class="group flex h-full flex-col text-inherit no-underline" href="/blogs/${escapeHtml(post.slug)}">
      <div class="aspect-video overflow-hidden bg-[#dce5e7]"><img class="block h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]" src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.coverImageAlt)}" /></div>
      <div class="flex flex-1 flex-col items-start p-5">
        <div class="flex w-full items-center justify-between gap-2.5 text-[1.3rem] text-blog-muted"><time datetime="${escapeHtml(post.publishedAt)}">${escapeHtml(post.publishedAt)}</time>${post.index === false ? '<span class="border border-[#c17a25] px-2 py-1 text-[1.2rem] font-bold text-[#75420b]">Sample</span>' : ""}</div>
        <h2 class="mb-2.5 mt-3.5 font-display text-[2.4rem] font-semibold leading-tight">${escapeHtml(post.title)}</h2>
        <p class="mb-5 text-[1.5rem] leading-relaxed text-blog-muted">${escapeHtml(post.description)}</p>
        <span class="mt-auto text-[1.4rem] font-black text-blog-blue">Read article</span>
      </div>
    </a>
  </article>`).join("");

  return `<div class="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
    <a class="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0" href="#blog-main">Skip to articles</a>
    ${renderBlogHeader()}
    <main class="mx-auto w-full max-w-[1120px] px-6 pt-[100px] max-[600px]:px-[18px]" id="blog-main">
      <section class="max-w-[760px] pb-16 max-[600px]:pb-11" aria-labelledby="blog-title">
        <p class="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">Explore <span class="px-1.5 text-blog-coral" aria-hidden="true">/</span> A growing topic library</p>
        <h1 class="m-0 font-display text-[5.6rem] font-semibold leading-[1.08] max-[800px]:text-[4.6rem] max-[600px]:text-[3.8rem]" id="blog-title">Useful ideas and information, all in one place.</h1>
        <p class="mt-[22px] max-w-[610px] text-[1.9rem] leading-[1.65] text-blog-muted max-[600px]:text-[1.7rem]">Find clear explainers, practical guides, and thoughtful reads across a growing range of subjects. New topics will be added as the collection grows.</p>
      </section>
      <section class="border-t border-blog-line pb-20 pt-[34px]" aria-labelledby="article-list-title">
        <div class="flex items-end justify-between gap-7"><div><p class="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">Explore the collection</p><h2 class="m-0 font-display text-[3.4rem] font-semibold" id="article-list-title">Latest articles</h2></div></div>
        <div class="mt-[26px] grid grid-cols-3 gap-5 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1">${cards}</div>
      </section>
    </main>
    ${renderSiteFooter()}
  </div>`;
}

function renderArticleBlocks(blocks) {
  return blocks.map((block) => {
    if (block.type === "link") {
      if (!/^https:\/\/[^\s"'<>]+$/i.test(block.url)) return "";
      return `<p class="mb-6"><a class="text-blog-blue underline underline-offset-4 hover:text-blog-coral" href="${escapeHtml(block.url)}" target="_blank" rel="noreferrer noopener">${escapeHtml(block.text)}</a></p>`;
    }
    if (block.type === "code") {
      return `<pre class="mb-7 overflow-x-auto rounded-sm bg-blog-ink p-4 font-code text-[1.4rem] leading-relaxed text-white"><code>${escapeHtml(block.text)}</code></pre>`;
    }
    if (block.type === "heading") {
      const id = block.text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return `<h2 class="mb-3.5 mt-[42px] scroll-mt-6 font-display text-[3rem] font-semibold leading-tight text-blog-ink max-[600px]:text-[2.6rem]" id="${escapeHtml(id)}">${escapeHtml(block.text)}</h2>`;
    }
    if (block.type === "list") {
      return `<ul class="mb-7 list-disc pl-6">${block.items.map((item) => `<li class="mb-2.5 list-disc pl-1">${escapeHtml(item)}</li>`).join("")}</ul>`;
    }
    return `<p class="mb-6">${escapeHtml(block.text)}</p>`;
  }).join("");
}

function renderBlogArticle(post) {
  return `<div class="min-h-screen bg-blog-paper font-lato text-base text-blog-ink">
    <a class="fixed left-2 top-2 z-[10001] -translate-y-[150%] bg-blog-ink px-3.5 py-2.5 text-white focus:translate-y-0" href="#article-content">Skip to article</a>
    ${renderBlogHeader()}
    <main class="mx-auto w-full max-w-[1120px] px-6 pb-1 pt-[100px] max-[600px]:px-[18px]" id="article-content">
      <nav aria-label="Breadcrumb"><ol class="flex flex-wrap gap-2 p-0 text-[1.3rem] text-blog-muted"><li><a class="text-blog-blue underline underline-offset-4" href="/">Portfolio</a><span class="px-2 text-blog-coral">/</span></li><li><a class="text-blog-blue underline underline-offset-4" href="/blogs">Blog</a><span class="px-2 text-blog-coral">/</span></li><li aria-current="page">${escapeHtml(post.title)}</li></ol></nav>
      <article class="blog-article">
        <header class="max-w-[850px] pb-7 pt-16">
          <p class="mb-3.5 text-[1.3rem] font-black uppercase text-blog-blue">${escapeHtml(post.tags.join(" / "))}</p>
          <h1 class="m-0 font-display text-[5rem] font-semibold leading-[1.08] max-[800px]:text-[4.6rem] max-[600px]:text-[3.8rem]">${escapeHtml(post.title)}</h1>
          <p class="mb-[22px] mt-[18px] text-[2rem] leading-[1.55] text-blog-muted max-[600px]:text-[1.7rem]">${escapeHtml(post.description)}</p>
          <div class="flex flex-wrap items-center gap-2 text-[1.4rem] leading-relaxed text-[#3e4c53]"><span>By ${escapeHtml(post.author || "Chirag Waghela")}</span><span aria-hidden="true">&middot;</span><time datetime="${escapeHtml(post.publishedAt)}">${escapeHtml(post.publishedAt)}</time>${post.index === false ? '<span class="border border-[#c17a25] px-2 py-1 text-[1.2rem] font-bold text-[#75420b]">Sample article</span>' : ""}</div>
        </header>
        <figure class="mx-auto mb-[38px]"><img class="block aspect-video max-h-[500px] w-full object-cover" src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.coverImageAlt)}" /><figcaption class="mt-2 text-[1.3rem] text-blog-muted">${escapeHtml(post.coverImageAlt)}</figcaption></figure>
        <div class="mx-auto max-w-[740px] pb-[72px] text-[1.8rem] leading-[1.8] text-[#29353b] max-[600px]:text-[1.7rem]">${renderArticleBlocks(post.content)}</div>
      </article>
    </main>
    ${renderSiteFooter()}
  </div>`;
}

function validatePosts(posts) {
  const slugs = new Set();
  for (const post of posts) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) {
      throw new Error(`Invalid blog slug: ${post.slug}`);
    }
    if (slugs.has(post.slug)) {
      throw new Error(`Duplicate blog slug: ${post.slug}`);
    }
    if (!post.title || !post.description || !post.publishedAt || !post.content) {
      throw new Error(`Blog post is missing required fields: ${post.slug}`);
    }
    slugs.add(post.slug);
  }
}

function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error("CRA build output is missing. Run npm run build first.");
  }

  validatePosts(blogData.posts);
  const indexablePosts = blogData.posts.filter((post) => post.index !== false);
  const blogIndexUrl = `${siteUrl}/blogs`;
  const blogImage = blogData.posts[0]
    ? `${siteUrl}${blogData.posts[0].coverImage}`
    : `${siteUrl}/assets/logos/v4.png`;
  const blogIndexHtml = preparePage({
    title: "Blogs | Chirag Waghela",
    description:
      "Explore clear explainers, practical guides, and thoughtful articles across a growing range of topics, all in one place.",
    canonical: blogIndexUrl,
    image: blogImage,
    type: "website",
    robots: "index,follow",
    rootContent: renderBlogIndex(),
    schema: {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Chirag Waghela Blog",
      description:
        "A growing library of clear explainers, practical guides, and thoughtful reads across topics.",
      url: blogIndexUrl,
      author: {
        "@type": "Person",
        name: "Chirag Waghela",
        url: `${siteUrl}/`
      },
      blogPost: indexablePosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${blogIndexUrl}/${post.slug}`
      }))
    }
  });

  const blogIndexDirectory = path.join(buildDirectory, "blogs");
  fs.mkdirSync(blogIndexDirectory, { recursive: true });
  fs.writeFileSync(path.join(blogIndexDirectory, "index.html"), blogIndexHtml);

  for (const [slug, page] of Object.entries(trustPages)) {
    const canonical = `${siteUrl}/${slug}`;
    const html = preparePage({
      title: `${page.title} | Chirag Waghela`,
      description: page.description,
      canonical,
      image: `${siteUrl}/assets/logos/v4.png`,
      type: "website",
      robots: "index,follow",
      rootContent: renderTrustPage(page),
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: page.title,
        description: page.description,
        url: canonical,
        dateModified: toIsoDate(page.lastUpdated),
        author: {
          "@type": "Person",
          name: "Chirag Waghela",
          url: `${siteUrl}/`
        }
      }
    });
    const pageDirectory = path.join(buildDirectory, slug);
    fs.mkdirSync(pageDirectory, { recursive: true });
    fs.writeFileSync(path.join(pageDirectory, "index.html"), html);
  }

  for (const post of blogData.posts) {
    const canonical = `${blogIndexUrl}/${post.slug}`;
    const publishedAt = toIsoDate(post.publishedAt);
    const updatedAt = toIsoDate(post.updatedAt || post.publishedAt);
    const html = preparePage({
      title: `${post.title} | Chirag Waghela Blog`,
      description: post.description,
      canonical,
      image: `${siteUrl}${post.coverImage}`,
      type: "article",
      robots: post.index === false ? "noindex,follow" : "index,follow",
      rootContent: renderBlogArticle(post),
      schema: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: `${siteUrl}${post.coverImage}`,
        datePublished: publishedAt,
        dateModified: updatedAt,
        author: {
          "@type": "Person",
          name: post.author || "Chirag Waghela",
          url: `${siteUrl}/`
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical
        },
        keywords: post.tags.join(", ")
      }
    });
    const postDirectory = path.join(blogIndexDirectory, post.slug);
    fs.mkdirSync(postDirectory, { recursive: true });
    fs.writeFileSync(path.join(postDirectory, "index.html"), html);
  }

  const sitemapUrls = [
    { loc: `${siteUrl}/`, lastmod: new Date().toISOString().slice(0, 10) },
    { loc: blogIndexUrl, lastmod: new Date().toISOString().slice(0, 10) },
    ...Object.keys(trustPages).map((slug) => ({
      loc: `${siteUrl}/${slug}`,
      lastmod: toIsoDate(trustPages[slug].lastUpdated)
    })),
    ...indexablePosts.map((post) => ({
      loc: `${blogIndexUrl}/${post.slug}`,
      lastmod: toIsoDate(post.updatedAt || post.publishedAt)
    }))
  ];
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map(
      ({ loc, lastmod }) =>
        `  <url><loc>${xmlEscape(loc)}</loc><lastmod>${lastmod}</lastmod></url>`
    ),
    '</urlset>',
    ''
  ].join("\n");
  fs.writeFileSync(path.join(buildDirectory, "sitemap.xml"), sitemap);

  const robotsPath = path.join(buildDirectory, "robots.txt");
  const robots = fs.existsSync(robotsPath)
    ? fs.readFileSync(robotsPath, "utf8").replace(/^Sitemap:.*\r?\n?/gm, "")
    : "User-agent: *\nDisallow:\n";
  fs.writeFileSync(
    robotsPath,
    `${robots.trimEnd()}\nSitemap: ${siteUrl}/sitemap.xml\n`
  );

  console.log(
    `Generated the blog index and ${blogData.posts.length} article pages (${indexablePosts.length} indexable).`
  );
}

main();