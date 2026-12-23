import Link from "next/link";
import { Arrow, Compass } from "./icons";

export function SiteFooter({ home = false }: { home?: boolean }) {
  const topLink = (
    <>
      Back to top <Arrow diagonal={false} />
    </>
  );

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <Compass className="footer-mark" />
          <span>© 2026 Aditya Kelkar</span>
        </div>
        <p className="footer-note">AI engineering · Systems · Self-hosting</p>
        {home ? (
          <a className="footer-top" href="#top">
            {topLink}
          </a>
        ) : (
          <Link className="footer-top" href="/#top">
            {topLink}
          </Link>
        )}
      </div>
    </footer>
  );
}
