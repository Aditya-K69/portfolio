import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs — Aditya Kelkar",
  description: "Writing from Aditya Kelkar on AI engineering and systems.",
};

export default function BlogsPage() {
  return (
    <main className="blogs-page">
      <nav className="nav shell">
        <Link className="brand" href="/" aria-label="Aditya Kelkar home">
          <span>AK</span>
        </Link>
        <div className="nav-links">
          <Link href="/">HOME</Link>
          <span className="nav-current">BLOGS</span>
          <Link href="/#contact">CONTACT</Link>
        </div>
      </nav>

      <section className="blogs-placeholder shell" aria-labelledby="blogs-title">
        <p className="eyebrow">WRITING / 01</p>
        <h1 id="blogs-title">
          BLOGS
          <br />
          <em>COMING SOON.</em>
        </h1>
        <p>
          I&apos;m putting together a few things worth reading. Check back soon.
        </p>
        <Link className="button button-ghost" href="/">
          BACK HOME
        </Link>
      </section>
    </main>
  );
}
