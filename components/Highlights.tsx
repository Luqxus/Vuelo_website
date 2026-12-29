import IPhone from "./IPhone";
import SplitHeading from "./SplitHeading";

export default function Highlights() {
  return (
    <section className="wrap section">
      <p className="tag">Why Vuelo</p><SplitHeading as="h2" lines={["Powerful features for", "your trips"]} /><p className="lead">Know your flight, protect your documents and follow the plane.</p>
      <div className="block pink"><div><h3>Why travellers keep<br />their pass here</h3><p>Boarding time, gate, seat and barcode on one screen, ready at the airport.</p><a className="btn ghost" href="#day">Learn more ↗</a></div><IPhone className="peek" screen="detail" alt="Boarding pass details" /></div>
      <div className="block cream flip"><div><h3>A private home for<br />your passports</h3><p>A separate passphrase protects them, with a recovery key and a warning six months before expiry.</p><a className="btn ghost" href="#faq">Learn more ↗</a></div><div className="slab id"><img className="shot" src="/screens/passport-card.webp" alt="A passport saved in the vault" /></div></div>
      <div className="block lilac"><div><h3>Follow the plane<br />on a live map</h3><p>See the route flown so far, how long is left, and the altitude and speed when available.</p><a className="btn ghost" href="#all">Learn more ↗</a></div><IPhone className="peek" screen="map" alt="A flight from Johannesburg to Cape Town on the live map" /></div>
    </section>
  );
}
