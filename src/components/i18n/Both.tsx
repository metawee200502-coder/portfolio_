/** Browsers don't know these loanwords and would break a line in the middle of them. */
const loanwords = /(โปรเจกต์|ช้อปปิ้ง)/;
const keepWhole = (text: string) => text.split(loanwords).map((part, index) => (
  index % 2 ? <span key={index} style={{ whiteSpace: "nowrap" }}>{part}</span> : part
));

/** The same text in both languages. The page holds both, and globals.css shows the one the visitor chose. */
export function Both({ en, th }: { en: React.ReactNode; th: React.ReactNode }) {
  return <><span data-l="en">{en}</span><span data-l="th" lang="th">{typeof th === "string" && loanwords.test(th) ? keepWhole(th) : th}</span></>;
}
