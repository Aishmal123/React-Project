import React, { useCallback, useEffect, useState, useRef } from "react";

const App = () => {
  const [charAllowed, setCharAllowed] = useState(false);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("");
  const passwordRef= useRef(null)
  const passwordGenerator = useCallback(() => {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let pass = "";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()[]{}~`";
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [charAllowed, length, numberAllowed]);
  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(() => {
    passwordGenerator();
  }, [ passwordGenerator]);

  return (
    <div className="bg-black text-2xl text-white w-screen h-screen p-25 flex justify-center">
      <h1 className="flex justify-center text-white">Password generator</h1>
      <div className="mx-5 justify-center max-w-md sm:max-w-lg md:max-w-xl sm:p-8  align-center bg-gray-700 px-25 my-10 rounded-2xl p-9 fixed">
        <div>
          <input ref={passwordRef}
            className="bg-white text-orange-500 p-5 max-w-full rounded-l  w-124"
            type="text"
            name="name"
            id=""
            value={password}
            checked={charAllowed}
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
            placeholder="create your password here"
            readOnly
          />
          <button className="bg-blue-800 p-5 rounded-r disabled " onClick={copyPasswordToClipboard}>copy</button>
        </div>
        <div className="flex flex-wrap gap-2 justify-between text-orange-500">
          <input
            type="range"
            min={12}
            max={25}
            name="range"
            id=""
            value={length}
            onChange={(e) => 
          setLength(Number(e.target.value))
            }
          />
          <label>Length:{length}</label>
          <input
            type="checkbox"
            name="numbers"
            id=""
            checked={numberAllowed}
            onChange={() => 
              setNumberAllowed((prev) => !prev)
            }
          />
          <span>Numbers</span>
          <input
            type="checkbox"
            name="characters"
            id=""
            checked={charAllowed}
            onChange={() => 
              setCharAllowed((prev) => !prev)
            }
          />
          <span>Characters</span>
        </div>
        <div>
          <button
            className="bg-orange-700 p-7 text-3xl color-white rounded-3xl my-10 flex font-semibold"
            onClick={passwordGenerator}
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
