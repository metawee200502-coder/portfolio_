import { Fragment } from "react";
import { thai } from "@/data/th";

const Words = ({ parts }: { parts: string[] }) => parts.map((word, index) => (
  <Fragment key={index}>
    {word.startsWith(" ") && " "}
    <span className="word"><span style={{ "--i": index } as React.CSSProperties}>{word.trim()}</span></span>
  </Fragment>
));

/** A heading whose words rise into place when it enters the screen. `isName` keeps it in English in both languages. */
export function Title({ as: Tag = "h2", isName = false, children, ...rest }: { as?: "h1" | "h2"; isName?: boolean; children: string } & React.HTMLAttributes<HTMLHeadingElement>) {
  const english = <Words parts={children.split(/(?= )/)} />;
  return (
    <Tag data-reveal {...rest}>
      {isName ? <span>{english}</span> : (
        <>
          <span data-l="en">{english}</span>
          <span data-l="th" lang="th"><Words parts={thai(children).split(/(?= )|\|/)} /></span>
        </>
      )}
    </Tag>
  );
}
