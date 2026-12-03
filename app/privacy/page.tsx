import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy · Vuelo" };

const privacyPage = {
  "title": "Privacy Policy",
  "intro": "This policy explains what Vuelo collects and how it is used.",
  "updated": "December 3rd, 2026",
  "sections": [
    {
      "heading": "What we collect",
      "body": "Your name and email from your sign-in; the tickets you save (flight details, passengers and boarding pass data); the passports you add to the vault (their details and photo page); a device token for flight alerts; and usage and crash reports through Firebase Analytics and Crashlytics."
    },
    {
      "heading": "How it is used",
      "body": "Tickets are stored on your device and in your account, so they appear on all your devices. Passports are encrypted before they are saved. Reading a passport and finding the face on it happen on your device. Flight status is requested from a flight data provider using the flight number and date only. Flight deals are requested from Travelpayouts using the cities and dates you search."
    },
    {
      "heading": "Deleting your data",
      "body": "You can delete your account in Settings at any time. This removes your account and all tickets and passports saved to it."
    },
    {
      "heading": "This website",
      "body": "This website sets no cookies and runs no analytics. It is hosted on Firebase Hosting, which may log technical data such as your IP address."
    }
  ]
};

export default function Page() {
  return <LegalPage path="/privacy" {...privacyPage} />;
}
