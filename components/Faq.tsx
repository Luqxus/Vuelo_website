import SplitHeading from "./SplitHeading";

export default function Faq() {
  return (
    <section id="faq" className="wrap section narrow">
      <p className="tag">FAQ</p><SplitHeading as="h2" lines={["Your questions answered"]} /><p className="lead">Quick answers about using Vuelo.</p>
      <details open><summary>Where can I get the app?</summary><p>Vuelo for Android is not publicly available yet. It is coming soon to Google Play.</p></details>
      <details><summary>What data does Vuelo collect?</summary><p>Your name and email from sign-in, the tickets you save (flight details, passengers and boarding pass data) and, if you use the vault, your passports in encrypted form. It also stores a device token so flight alerts can reach you, and collects usage and crash reports through Firebase Analytics and Crashlytics. Flight status is requested from a flight data provider using the flight number and date.</p></details>
      <details><summary>Is flight information always accurate?</summary><p>Flight information may be delayed or inaccurate, so always check with your airline.</p></details>
      <details><summary>Are the deal prices final?</summary><p>No. Prices were found in recent searches and can change. The booking site shows the current price.</p></details>
      <details><summary>Can I delete my account?</summary><p>Yes, in Settings at any time. This removes your account and all tickets saved to it.</p></details>
    </section>
  );
}
