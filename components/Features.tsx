import Icon from "./Icon";
import SplitHeading from "./SplitHeading";

export default function Features() {
  return (
    <section id="features" className="wrap section">
      <p className="tag">Features</p><SplitHeading as="h2" lines={["Travel tools that work"]} /><p className="lead">Your tickets, flight status and documents, without digging through email.</p>
      <div className="three">
      <article className="card"><header><span className="dot"><Icon name="scan" /></span><div><h3>Scan boarding passes</h3><p>Point the camera and the details are filled in.</p></div></header><div className="panel"><div className="panel-h"><b>Scanned</b><span>+ Add ticket</span></div><div className="money peach"><small>FlySafair · FA351</small><b>HLA → CPT</b></div><div className="money lav"><small>South African Airways · SAA222</small><b>JNB → GRU</b></div></div></article>
      <article className="card"><header><span className="dot"><Icon name="passport" /></span><div><h3>Passport vault</h3><p>Read on your phone, encrypted before saving.</p></div></header><div className="idcard"><img className="shot" src="/screens/passport-card.webp" alt="The passport card: picture, QR code and details" /></div></article>
      <article className="card"><header><span className="dot"><Icon name="airplane" /></span><div><h3>Flight status</h3><p>Gates and delays for the flights you saved.</p></div></header><div className="panel"><div className="panel-h"><b>Example</b><span>Today</span></div><div className="money peach"><small>FlySafair · FA351</small><b>Gate B7</b></div><div className="money lav"><small>South African Airways · SAA222</small><b>+20 min</b></div></div></article>
      </div>
    </section>
  );
}
