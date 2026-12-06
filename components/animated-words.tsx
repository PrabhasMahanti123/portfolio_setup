/** Server-rendered words remain readable when JavaScript or motion is disabled. */
export function AnimatedWords({ text }: { text: string }) {
  return <>{text.split(" ").map((word, index) => <span className="word-clip" key={`${index}-${word}`}><span className="word-reveal">{word}</span>{" "}</span>)}</>
}
