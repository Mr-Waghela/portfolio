# Chirag Waghela Portfolio

A responsive React portfolio with a single-page profile and a JSON-driven blog. It presents professional experience, selected projects, social links, a downloadable resume, and frontend articles.

## Getting Started

Install the dependencies and start the development server:

```bash
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the development server. |
| `npm test` | Run the Create React App test runner. |
| `npm run build` | Create an optimized production build, static blog pages, SEO metadata, and sitemap in `build/`. |
| `npm run tailwind:build` | Generate the Tailwind stylesheet from the project source. |
| `npm run eject` | Copy the Create React App configuration into the project. This is a one-way operation. |

Portfolio and blog styling uses Tailwind CSS. The development and production scripts generate the stylesheet automatically; edit utility classes in the React components and blog page generator. AOS supplies its own animation stylesheet.

## Project Structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Application entry component. |
| `src/pages/Home.jsx` | Composes the portfolio sections and initializes scroll animations. |
| `src/pages/Blog.jsx` | Blog index, shared article template, and not-found view. |
| `src/components/` | Header, banner, about, experience, projects, contact, and supporting components. |
| `src/data.js` | Portfolio text, experience history, project details, and social links. |
| `src/data/blogs/` | Category-specific blog JSON files and their shared data aggregator. |
| `scripts/generate-blog-pages.js` | Generates static blog HTML pages, metadata, structured data, and sitemap during builds. |
| `tailwind.config.js` | Tailwind content paths, project colors, and font families. |
| `src/tailwind.input.css` | Tailwind directives used to generate `src/tailwind.generated.css`. |
| `public/assets/` | Images, logos, and the downloadable resume. |
| `public/index.html` | Document metadata, fonts, and analytics bootstrap. |
| `vercel.json` | Vercel redirect configuration. |

## Updating Content

Edit `src/data.js` to update the introduction, experience timeline, project cards, typewriter text, and social links. Add or replace static images and the resume under `public/assets/`, then update the corresponding asset paths in the source.

To add a blog post, add it to the category-specific JSON file under `src/data/blogs/`. Use `indian-news.json` for India-focused stories and `luxury.json` for luxury and watch stories. Each file contains an array of posts. Import the new category file in `src/data/blogs/index.js` and include its posts in the exported `posts` array. Each post needs a unique lowercase, hyphenated `slug`, `title`, `description`, `publishedAt`, `author`, `tags`, `coverImage`, `coverImageAlt`, and `content`. Content blocks support `paragraph`, `heading`, `list`, `link`, and `code` types. The blog index and all article pages use the same React layout; running `npm run build` generates `/blogs/` and `/blogs/<slug>/` static HTML pages from the aggregated JSON.

Set `"index": false` on a draft or sample article to display a Sample label, mark it `noindex`, and omit it from the sitemap. Set `"index": true` when it is ready to publish. The build generates unique page titles, descriptions, canonical and social metadata, BlogPosting structured data, `sitemap.xml`, and a sitemap reference in `robots.txt`. The canonical site origin is configured in `src/pages/Blog.jsx` and `scripts/generate-blog-pages.js`; update both if the production domain changes.

Blog pages include semantic landmarks, a skip link, keyboard-visible focus, labeled search, announced search results, descriptive image text, and reduced-motion handling.

The contact form is implemented in `src/components/Contact.jsx` and currently submits to Formspree. Verify the form endpoint and its Formspree settings before deploying changes to the contact flow.

## Production

Run `npm run build` and deploy the generated `build/` directory to a static hosting provider. The postbuild step creates static routes for each blog slug, so direct links work and crawlers receive page-specific metadata. After deployment, submit `/sitemap.xml` in Google Search Console and inspect representative blog URLs. Indexing and search position depend on Google's crawl and content-quality systems and cannot be guaranteed by metadata alone. The Vercel configuration redirects `/assets/img/daya-snacks.jpg` to the Daya Snacks menu website.