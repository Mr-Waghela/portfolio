const BlogHeader = () => (
  <header className="fixed inset-x-0 top-0 z-[99] border-b border-[#f3f3f3] bg-white px-5 font-sans">
    <nav className="mx-auto flex h-[71px] w-full max-w-[1220px] items-center justify-between" aria-label="Blog navigation">
      <a href="/" className="group relative flex h-[50px] w-[50px] shrink-0 items-center justify-center border-[5px] border-black transition-transform duration-500 hover:-rotate-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral" aria-label="Portfolio home">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[1.3rem] font-bold text-black transition-transform duration-500 group-hover:rotate-90">CW</span>
      </a>
      <a href="/" className="px-2.5 py-2.5 text-[1.1rem] font-bold uppercase tracking-[2px] text-blog-ink transition-colors hover:text-blog-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-blog-coral">
        Portfolio
      </a>
    </nav>
  </header>
);

export default BlogHeader;