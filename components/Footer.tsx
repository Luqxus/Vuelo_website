import Link from "next/link";
import HomeLink from "./HomeLink";

export default function Footer({ current }: { current?: string }) {
  return (
    <footer className="wrap">
      <div>
        <HomeLink home={!current} className="brand"><img src="/logo.svg" alt="" width="28" height="28" />Vuelo</HomeLink>
        <p>Keep every boarding pass and follow every flight in one place.</p>
        <div className="cols">
          <div><b>Product</b><a href="/#features">Features</a><a href="/#day">Travel day</a></div>
          <div><b>Pages</b><a href="/#all">Everything</a><HomeLink home={!current}>Home</HomeLink></div>
          <div><b>Help</b><a href="/#faq">FAQ</a><a href="/#get">Get the app</a></div>
          <div><b>Legal</b><Link href="/privacy" aria-current={current === "/privacy" ? "page" : undefined}>Privacy Policy</Link><Link href="/terms" aria-current={current === "/terms" ? "page" : undefined}>Terms and Conditions</Link></div>
        </div>
        <p className="fine">App screens shown with example data.</p>
      </div>
      <div className="wordmark" aria-hidden="true">VUELO</div>
    </footer>
  );
}
