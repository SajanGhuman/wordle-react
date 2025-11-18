import { arrGenerator } from "../../lib/utils";

export default function Grid({ rows, cols, charArr, ongoingRow }) {
  return (
    <div className="flex">
      {arrGenerator(rows).map((r) => (
        <div key={r.key}>
          {arrGenerator(cols).map((c, i) => (
            <div
              key={c.key}
              className="flex h-20 w-20 items-center justify-center border-2 border-white"
            >
              {ongoingRow < i ? undefined : charArr}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
