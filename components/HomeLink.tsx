import Link from "next/link";

type Props = { home: boolean; className?: string; children: React.ReactNode };

// On the home page this scrolls back to the top; elsewhere it leads there
export default function HomeLink({ home, className, children }: Props) {
  return home ? (
    <a className={className} href="#top">{children}</a>
  ) : (
    <Link className={className} href="/">{children}</Link>
  );
}
