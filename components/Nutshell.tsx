import Icon from "./Icon";
import SplitHeading from "./SplitHeading";

export default function Nutshell() {
  return (
    <section className="wrap section">
      <p className="tag">At a glance</p><SplitHeading as="h2" lines={["Vuelo in a nutshell"]} /><p className="lead">The details that make travel day easier.</p>
      <div className="bento">
        <article className="tall"><span className="round dk"><Icon name="lock" /></span><h3>Locked when you leave</h3><p>Open the app with a 6-digit PIN or your fingerprint. Your passports sit behind a second lock with their own passphrase.</p></article>
        <article className="photo"><img className="shot" src="/screens/tickets.webp" alt="" width="640" height="1428" /><span>Your wallet</span></article>
        <article><Icon name="language" /><div><strong>4</strong><small>Languages</small></div></article>
        <article className="grad"><strong>6</strong><small>Months of notice before a passport expires</small></article>
        <article><Icon name="scan" /><div><strong>4</strong><small>Barcode formats</small></div></article>
        <article className="night wide"><p>“Read on this device, stored encrypted.”</p><small>From the Add passport screen</small></article>
      </div>
    </section>
  );
}
