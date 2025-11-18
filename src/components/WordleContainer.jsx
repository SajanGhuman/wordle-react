import { useState } from "react";
import Grid from "./Grid";
import WordInput from "./WordInput";

export default function WordleContainer() {
  const [char, setChar] = useState("");
  const [charArr, setCharArray] = useState([]);
  const [ongoingRow, setOnGoingRow] = useState(0);

  function handleSubmit() {
    let arr = char.split("");
    setCharArray(arr);
  }
  return (
    <div className="flex flex-col gap-5">
      <Grid rows={5} cols={5} charArr={charArr} ongoingRow={ongoingRow} />
      <WordInput char={char} setChar={setChar} handleSubmit={handleSubmit} />
    </div>
  );
}
