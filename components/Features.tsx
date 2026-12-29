import Icon from "./Icon";
import SplitHeading from "./SplitHeading";

export default function Features() {
  return (
    <section id="features" className="wrap section">
      <p className="tag">Features</p><SplitHeading as="h2" lines={["Travel tools that work"]} /><p className="lead">Your tickets, flight status and documents, without digging through email.</p>
      <div className="three">
      <article className="card"><header><span className="dot"><Icon name="scan" /></span><div><h3>Scan boarding passes</h3><p>Point the camera and the details are filled in.</p></div></header><div className="panel"><div className="panel-h"><b>Scanned</b><span>+ Add ticket</span></div><div className="money peach"><small>FlySafair · FA351</small><b>HLA → CPT</b></div><div className="money lav"><small>South African Airways · SAA222</small><b>JNB → GRU</b></div></div></article>
      <article className="card"><header><span className="dot"><Icon name="passport" /></span><div><h3>Passport vault</h3><p>Read on your phone, encrypted before saving.</p></div></header><div className="idcard"><img className="shot" src="/screens/passport-card.webp" alt="The passport card: picture, QR code and details" /></div></article>
      <article className="card"><header><span className="dot"><Icon name="airplane" /></span><div><h3>Live flight map</h3><p>Where the plane is, how high and how fast.</p></div></header><div className="panel flight"><div className="panel-h"><b>HLA → CPT</b><span>In flight</span></div><svg className="route" viewBox="0 0 240 80" aria-hidden="true"><path className="ahead" d="M12 68Q120 -36 228 68" /><path className="flown" pathLength="100" d="M12 68Q120 -36 228 68" /><circle cx="12" cy="68" r="4" /><circle cx="228" cy="68" r="4" /></svg><div className="panel-h"><span>Altitude<b>36,000 ft</b></span><span>Speed<b>438 kt</b></span></div></div></article>
      </div>
    </section>
  );
}
