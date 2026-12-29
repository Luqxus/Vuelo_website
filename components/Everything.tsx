import SplitHeading from "./SplitHeading";

export default function Everything() {
  return (
    <section id="all" className="wrap section">
      <p className="tag">Everything</p><SplitHeading as="h2" lines={["Everything in one app"]} /><p className="lead">One place for the whole trip.</p>
      <div className="pricing">
        <div className="list"><ul><li>Boarding pass scanning</li><li>Wallet of saved tickets</li><li>Delay and gate alerts</li><li>Live flight map</li><li>Boarding pass sharing</li><li>Calendar entries</li><li>Altitude and speed</li><li>Encrypted passport vault</li><li>Expiry warnings</li><li>PIN, Face ID or fingerprint</li><li>Four languages</li><li>Tickets on your devices</li></ul><a className="btn dark" href="#get">Get the app ↗</a></div>
        <div className="plans"><label className="plan"><input type="radio" name="area" defaultChecked /><span><b>Wallet</b><small>Boarding passes and flight alerts.</small></span></label><label className="plan"><input type="radio" name="area" /><span><b>Vault</b><small>Encrypted passports with expiry warnings.</small></span></label><label className="plan"><input type="radio" name="area" /><span><b>Live map</b><small>Where the plane is, how high and how fast.</small></span></label></div>
      </div>
    </section>
  );
}
