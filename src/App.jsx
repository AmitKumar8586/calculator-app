import { useState, useEffect } from "react";

const buttons = [
  "7",
  "8",
  "9",
  "/",
  "4",
  "5",
  "6",
  "*",
  "1",
  "2",
  "3",
  "-",
  "0",
  ".",
  "=",
  "+",
  "A/C",
  "⌫",
  "%",
];

const operators = ["/", "*", "-", "+", "%"];

function Calculator() {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Enter") {
        handleButtonClick("=");
      } else if (event.key === "Backspace") {
        handleButtonClick("⌫");
      } else if (event.key === "Escape") {
        handleButtonClick("A/C");
      } else if (buttons.includes(event.key)) {
        handleButtonClick(event.key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [display]);

  function handleButtonClick(button) {
    const lastChar = display.at(-1);

    // Clear all
    if (button === "A/C") {
      setDisplay("");
      return;
    }

    // Remove last character
    if (button === "⌫") {
      setDisplay((prevDisplay) => prevDisplay.slice(0, -1));
      return;
    }

    // Calculate result
    if (button === "=") {
      try {
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("Error");
      }
      return;
    }

    // Replace operator if two operators are entered consecutively
    if (operators.includes(button) && operators.includes(lastChar)) {
      setDisplay((prevDisplay) => prevDisplay.slice(0, -1) + button);
      return;
    }

    // Prevent starting with *, / or %
    if (display === "" && ["/", "*", "%"].includes(button)) {
      return;
    }

    // Append button
    setDisplay((prevDisplay) => prevDisplay + button);
  }

  function getButtonStyle(button) {
    if (button === "=") {
      return "bg-green-500 hover:bg-green-600 text-white";
    }

    if (button === "A/C" || button === "⌫") {
      return "bg-red-500 hover:bg-red-600 text-white";
    }

    if (operators.includes(button)) {
      return "bg-orange-500 hover:bg-orange-600 text-white";
    }

    return "bg-gray-200 hover:bg-gray-300 text-black";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-5">
        <input
          type="text"
          value={display}
          readOnly
          className="w-full h-20 border rounded-lg text-right text-4xl px-4 outline-none mb-5"
        />

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button) => (
            <button
              key={button}
              onClick={() => handleButtonClick(button)}
              className={`h-16 rounded-lg text-xl font-bold active:scale-95 transition ${getButtonStyle(
                button,
              )}`}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;
