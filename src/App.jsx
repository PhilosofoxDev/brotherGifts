import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div id="center">
      <label className="text-3xl text-white">Enter the code:</label>
      <input
        type="text"
        placeholder="code"
        className="border-2 border-gray-700 w-50 h-10 rounded-2xl bg-gray-800 text-center"
      ></input>
    </div>
  );
}

export default App;
