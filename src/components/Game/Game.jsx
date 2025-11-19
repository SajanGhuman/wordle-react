import React, { useState } from "react";
import { sample, range } from "../../utils";
import { WORDS } from "../../data";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { checkGuess } from "../../game-helpers";

// Pick a random word on every pageload.
// To make debugging easier, we'll log the solution in the console.

const answer = sample(WORDS);
console.info({ answer });
function Game() {
  const [input, setInput] = useState("");
  const [guess, setGuess] = useState([]);
  const [guessRes, setGuessRes] = useState([]);
  const [didWin, setDidWin] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (guess.length === NUM_OF_GUESSES_ALLOWED - 1 && input.toUpperCase() != answer){ setDidWin('lost')}
    if (input.toUpperCase() === answer) {
      setDidWin("won");
      return
    }
    const i = input.toUpperCase();
    console.log(i);
    setGuessRes((prev) => [...prev, checkGuess(input, answer)]);
    console.log(checkGuess(input, answer));
    setGuess((prev) => [...prev, i]);
    setInput("");
  }

  return (
    <div className="guess-results">
      {range(NUM_OF_GUESSES_ALLOWED).map((r, ri) => (
        <p className="guess" key={ri}>
          {range(5).map((c, ci) => (
            <span key={ci} className={`cell ${guessRes[ri]?.[ci].status}`}>
              {guess[ri]?.[ci] ?? ""}
            </span>
          ))}
        </p>
      ))}

      <form onSubmit={(e) => handleSubmit(e)} className="guess-input-wrapper">
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          minLength={5}
          maxLength={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          id="guess-input"
          type="text"
          disabled={didWin && true}
        />
        {didWin === "won" && (
          <div className="happy banner">
            <p>
              <strong>Congratulations!</strong> Got it in
              <strong>{' '}{guess.length} guesses</strong>.
            </p>
          </div>
        )}
        {didWin === "lost" && (
          <div className="sad banner">
            <p>
              Sorry, the correct answer is <strong>{answer}</strong>.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

export default Game;
