import { Link } from "react-router-dom";
import { Reveal } from "../components/ui/Chapter";

export function NotFoundPage() {
  return (
    <main id="main" className="shell chapter">
      <Reveal>
        <p className="kicker">
          <span className="no">404</span> Not found
        </p>
        <h1 className="display-huge mt-10 text-text-primary">
          This page <em className="italic text-t-lime">isn&rsquo;t here.</em>
        </h1>
        <p className="lede mt-8 max-w-xl">
          The link you followed may be broken or the page may have been moved.
        </p>
        <Link to="/" className="btn-ink mt-12">
          ← Return to homepage
        </Link>
      </Reveal>
    </main>
  );
}
