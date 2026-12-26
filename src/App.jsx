import { useState, useRef } from "react";
import Confetti from "react-confetti";
import "./App.css";

const environment = import.meta.env;

export default function App() {
  const inputRef = useRef("");
  const [showCode, setShowCode] = useState(false);

  const accessCode = () => {
    if (inputRef.current.value === environment.VITE_CODE_TO_ENTER) {
      console.log("Correct!");
      setShowCode(true);
    } else {
      alert("You fucking suck");
      console.log("nope");
    }
  };

  return (
    <div className="flex h-screen justify-center align-middle items-center self-center justify-items-center justify-self-center">
      {!showCode && (
        <div>
          <div className="pt-150">
            <form className="flex-col relative justify-center align-middle">
              <h2 className="text-3xl text-white pb-4">Enter the code:</h2>
              <input
                type="text"
                ref={inputRef}
                placeholder="Code"
                className="border-2 border-gray-700 w-50 h-10 rounded-2xl bg-gray-800 text-center justify-self-center text-white pr-4 pl-4"
              />
              <button
                onClick={accessCode}
                className="w-30 h-8 rounded-lg bg-gray-200 border-2 border-gray-600 text-gray-800 font-bold cursor-pointer ml-3"
              >
                Enter
              </button>
            </form>
          </div>
          <div className="flex-col pt-30 justify-center align-baseline self-baseline justify-self-center pb-20">
            <div className="flex-col w-200 h-fit border-2 rounded-xl self-center justify-center align-middle justify-items-center p-2 pr-40">
              <div className="w-full justify-start">
                <h2 className="flex w-full">Clues:</h2>
                <h3 className="flex w-full">
                  (Enter the answers in order. No spaces, no caps)
                </h3>
                <h3 className="flex w-full text-xs">
                  (If you need a hint, I need a favor :]]]])
                </h3>
              </div>
              <div className="mt-5 w-full justify-items-start ml-12 font-medium">
                <ol
                  type="1"
                  className="list-decimal space-y-4 text-start wrap-anywhere"
                >
                  <li>
                    On Nathan's shelf: How many letters are on the cover of the
                    book that inspired a popular video game?
                  </li>
                  <li>
                    What is the longest word of the brand of calendar that dad
                    uses?
                  </li>
                  <li>
                    How many total traffic light fixtures direct traffic every
                    day at the intersection of Sterns and Randall?
                  </li>
                  <li>
                    From the Audi's liscence plate: Digit 1 * Digit 2 - Digit 4
                    * Digit 5 / Digit 3 + The first chracter in HEX * What HEX
                    character the second character rhymes with in HEX
                  </li>
                  <li>
                    What is the first and last name of the newly-signed Chicago
                    Bears Defensive Player who once clarified that he wears
                    brightly-colored sleeves during games so his daughter can
                    spot him on TV?
                  </li>
                  <li>How much did dad weigh on May 29th?</li>
                  <li>What page am I on in "Game AI Uncovered"</li>
                  <li>
                    From all of K-12: What is the last name of my favorite
                    teacher?
                  </li>
                  <li>
                    What is the Month and Day that my internship starts? (Enter
                    in MMDD format)
                  </li>
                  <li>
                    What computer architecture method, efficient due to storing
                    instructions and data in the same memory, was developed in
                    1945 and is almostly exlusively by general-purpose computing
                    devices today?
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
      {showCode && (
        <div className="flex-col w-screen h-screen">
          {/* The Confetti Reckoning... */}
          <div>
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
            <Confetti />
          </div>
          <div className="">
            <h1>CONFLATULATIONS!</h1>
            <h2>Oh shit I gotta email you those codes one sec...</h2>
          </div>
        </div>
      )}
    </div>
  );
}
