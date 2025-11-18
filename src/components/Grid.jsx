import { arrGenerator } from "../../lib/utils";

export default function Grid({
  rows,
  cols,
  charArr,
  ongoingRow,
  setOnGoingRow,
}) {
  return (
    <div className="flex-col">
      {arrGenerator(rows).map((r, rowIndex) => (
        <div className="flex" key={r.key}>
          {arrGenerator(cols).map((c, colIndex) => (
            <div
              key={c.key}
              className="flex h-20 w-20 items-center justify-center border-2 border-white"
            >
              {charArr[rowIndex]?.value[colIndex]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
