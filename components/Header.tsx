import HomeLink from "./HomeLink";

const links = [
  ["#top", "Home"],
  ["#features", "Features"],
  ["#day", "Travel day"],
  ["#all", "Everything"],
  ["#faq", "FAQ"],
];

// The home page has links to its sections; other pages only lead back to it
export default function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="nav wrap">
      <HomeLink home={home} className="brand">
        <img src="/logo.svg" alt="" width="28" height="28" />
        Vuelo
      </HomeLink>
      {home && (
        <>
          <nav aria-label="Main">
            {links.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a className="btn dark small" href="#get">Get the app ↗</a>
        </>
      )}
    </header>
  );
}
