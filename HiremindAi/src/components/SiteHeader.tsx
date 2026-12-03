import { Link } from "react-router-dom";
import Brand from "./Brand";

function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <nav className="nav-links" aria-label="Main navigation">
        <a href="/#features">Features</a>
        <Link to="/login">Login</Link>
        <Link className="button" to="/signup">
          Get started
        </Link>
      </nav>
    </header>
  );
}

export default SiteHeader;
