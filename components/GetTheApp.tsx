import SplitHeading from "./SplitHeading";

export default function GetTheApp() {
  return (
    <section id="get" className="cta">
      <div className="wrap">
        <div><SplitHeading as="h2" lines={["Start travelling", "smarter with Vuelo!"]} /><p>Coming soon to Google Play.</p>
          <a className="btn" href="#features">Explore features ↗</a> <a className="btn line" href="#faq">Read the FAQ ↗</a>
          <ul><li>Boarding pass wallet</li><li>Flight alerts</li><li>Passport vault</li></ul></div>
        <div className="phone"><img className="shot" src="/screens/tickets.webp" alt="" width="640" height="1428" /></div>
      </div>
    </section>
  );
}
