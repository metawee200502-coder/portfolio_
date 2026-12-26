/** A heading whose words rise into place when it enters the screen. */
export function Title({ as: Tag = "h2", children, ...rest }: { as?: "h1" | "h2"; children: string } & React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <Tag data-reveal {...rest}>
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="word"><span style={{ "--i": index } as React.CSSProperties}>{word}</span></span>
        </span>
      ))}
    </Tag>
  );
}
