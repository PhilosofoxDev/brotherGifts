import { useState, useRef } from "react";
import "./App.css";

const correctCode = import.meta.env.VITE_CODE_TO_ENTER;

function App() {
  const inputRef = useRef("");
  const [showCode, setShowCode] = useState(false);

  const accessCode = () => {
    if (inputRef.current.value === correctCode) {
      console.log("Correct!");
      setShowCode(true);
    } else {
      console.log("nope");
    }
  };

  return (
    <div id="center">
      {!showCode && (
        <form id="center">
          <h2 className="text-3xl text-white">Enter the code:</h2>
          <input
            type="text"
            ref={inputRef}
            placeholder="code"
            className="border-2 border-gray-700 w-50 h-10 rounded-2xl bg-gray-800 text-center"
          />
          <button
            onClick={accessCode}
            className="w-30 h-8 rounded-lg bg-gray-200 border-2 border-gray-600 text-gray-800 font-bold cursor-pointer"
          >
            Enter
          </button>
        </form>
      )}
      {showCode && <h1>Oh shit I gotta email you those one sec...</h1>}
    </div>
  );
}

export default App;
