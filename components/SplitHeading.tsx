import { Fragment, type CSSProperties } from "react";

// A headline split into letters, so they can drop in one at a time. Words stay whole so lines wrap normally.
export default function SplitHeading({ as: Tag, lines }: { as: "h1" | "h2"; lines: string[] }) {
  let letters = 0;
  return (
    <Tag aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line.split(" ").map((word, w) => (
            <Fragment key={w}>
              {w > 0 && " "}
              <span className="word" aria-hidden="true">
                {[...word].map((letter, l) => (
                  <span key={l} className="letter" style={{ "--d": `${150 + letters++ * 28}ms` } as CSSProperties}>
                    {letter}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
