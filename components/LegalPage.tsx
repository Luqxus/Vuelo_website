import Link from "next/link";
import Footer from "./Footer";
import Header from "./Header";

const legalLinks = [
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms and Conditions"],
];

type Props = {
  path: string;
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: string }[];
};

export default function LegalPage({ path, title, intro, updated, sections }: Props) {
  return (
    <div className="page-legal">
      <Header />
      <main className="legal wrap">
        <article>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <b>{title}</b>
          </nav>
          <h1>{title}</h1>
          <p>{intro}</p>
          <p><em>Last updated: {updated}</em></p>
          {sections.map((section, i) => (
            <section key={section.heading}>
              <h2><span>{i + 1}.</span>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </article>
        <nav className="side" aria-label="Legal pages">
          {legalLinks.map(([href, label]) => (
            <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
      </main>
      <Footer current={path} />
    </div>
  );
}
