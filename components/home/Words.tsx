import { Fragment } from "react";

/** Lines of text whose words can rise into place one by one. Reads as normal text. */
export default function Words({ lines }: { lines: string[] }) {
  return lines.map((line, n) =>
    line.split(" ").map((word, i) => (
      <Fragment key={`${n}-${i}`}>
        {n && !i ? <br /> : null}{" "}
        <span className="w">
          <span>{word}</span>
        </span>
      </Fragment>
    )),
  );
}
