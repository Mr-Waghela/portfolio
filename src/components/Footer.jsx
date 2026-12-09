const Footer = () => {
  return (
    <footer className="site-footer border-t border-blog-line bg-white">
      <div className="site-footer__inner">
        <nav className="footer-nav" aria-label="Site information">
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/financial-disclaimer">Financial Disclaimer</a>
          <a href="/blogs">Blog</a>
        </nav>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Chirag Waghela
        </p>
      </div>
    </footer>
  );
};

export default Footer;
