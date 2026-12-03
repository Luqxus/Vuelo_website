import Icon from "./Icon";
import SplitHeading from "./SplitHeading";

export default function TravelDay() {
  return (
    <section id="day" className="band section">
     <div className="wrap">
      <p className="tag">Travel day</p><SplitHeading as="h2" lines={["Designed for your travel day"]} /><p className="lead">What you need between leaving home and landing.</p>
      <div className="around">
        <div><article className="mini"><Icon name="boardingpass" /><h3>Flight alerts</h3><p>Hear about delays, gate changes and cancellations.</p></article><article className="mini"><Icon name="airplane" /><h3>Live flight map</h3><p>See where your flight is, with altitude and speed when available.</p></article></div>
        <div className="glow"><div className="phone"><img className="shot" src="/screens/detail.webp" alt="A boarding pass in the Vuelo app" width="640" height="1428" /></div></div>
        <div><article className="mini"><Icon name="arrow_up_right" /><h3>Share a pass</h3><p>Send a boarding pass to the person travelling with you.</p></article><article className="mini"><Icon name="language" /><h3>Four languages</h3><p>English, German, French and Simplified Chinese.</p></article></div>
      </div>
     </div>
    </section>
  );
}
