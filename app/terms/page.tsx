import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = { title: "Terms and Conditions · Vuelo" };

const termsPage = {
  "title": "Terms and Conditions",
  "intro": "By using Vuelo you agree to these terms.",
  "updated": "December 3rd, 2026",
  "sections": [
    {
      "heading": "Using the app",
      "body": "Vuelo helps you keep and follow your flight tickets. Flight information may be delayed or inaccurate, so always check with your airline."
    },
    {
      "heading": "Your account",
      "body": "You are responsible for keeping your sign-in secure and for the tickets you add."
    },
    {
      "heading": "Changes",
      "body": "These terms may change. Continuing to use the app means you accept the new terms."
    }
  ]
};

export default function Page() {
  return <LegalPage path="/terms" {...termsPage} />;
}
