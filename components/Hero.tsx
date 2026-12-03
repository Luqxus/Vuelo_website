import Icon from "./Icon";
import SplitHeading from "./SplitHeading";

export default function Hero() {
  return (
    <section className="hero">
      <div className="ghostword" aria-hidden="true">VUELO</div>
      <p className="proof"><span className="faces"><i><Icon name="airplane" /></i><i><Icon name="passport" /></i><i><Icon name="scan" /></i></span>Coming soon to Google Play</p>
      <SplitHeading as="h1" lines={["Take control of your", "travel journey"]} />
      <p className="lead">Keep every boarding pass and follow every flight in one place.</p>
      <a className="btn" href="#features">See what it does ↗</a>
      <div className="stage">
        <div className="float left"><span className="round dk"><Icon name="airplane" /></span><span><b>FA351</b><small>Boarding pass saved</small></span><span className="end"><b>B7</b><small>Gate</small></span></div>
        <div className="tilt"><img className="shot" src="/screens/tickets.webp" alt="The Vuelo wallet with two saved tickets" width="640" height="1428" /></div>
        <div className="float right"><span className="round yl"><Icon name="boardingpass" /></span><span><b>SAA222</b><small>Flight alert</small></span><span className="end"><b>+20 min</b><small>Delayed</small></span></div>
      </div>
    </section>
  );
}
