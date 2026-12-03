import SplitHeading from "./SplitHeading";

export default function Highlights() {
  return (
    <section className="wrap section">
      <p className="tag">Why Vuelo</p><SplitHeading as="h2" lines={["Powerful features for", "your trips"]} /><p className="lead">Know your flight, protect your documents and find your next one.</p>
      <div className="block pink"><div><h3>Why travellers keep<br />their pass here</h3><p>Boarding time, gate, seat and barcode on one screen, ready at the airport.</p><a className="btn ghost" href="#day">Learn more ↗</a></div><div className="slab"><img className="shot" src="/screens/detail.webp" alt="Boarding pass details" width="640" height="1428" /></div></div>
      <div className="block cream flip"><div><h3>A private home for<br />your passports</h3><p>A separate passphrase protects them, with a recovery key and a warning six months before expiry.</p><a className="btn ghost" href="#faq">Learn more ↗</a></div><div className="slab id"><img className="shot" src="/screens/passport-card.webp" alt="A passport saved in the vault" /></div></div>
      <div className="block lilac"><div><h3>One place to plan<br />your next flight</h3><p>Search a route, browse recent fares, then check the current price before you book.</p><a className="btn ghost" href="#all">Learn more ↗</a></div><div className="slab"><img className="shot" src="/screens/deals.webp" alt="Flight search screen" width="640" height="1428" /></div></div>
    </section>
  );
}
