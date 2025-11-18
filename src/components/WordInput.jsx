export default function WordInput({ char, setChar, handleSubmit }) {
  return (
    <form
      className="flex flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        if (char.length != 5) {
          window.alert("atleat 5 words");
          return;
        }
        setChar("");
        handleSubmit();
      }}
    >
      <input
        onChange={(e) => {
          setChar(e.target.value);
        }}
        value={char}
        maxLength="5"
        className="text w-{300px} h-{300px} border-2 border-white bg-[#262624]"
      />
      <button>Submit</button>
    </form>
  );
}
