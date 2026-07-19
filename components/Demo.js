import React from "react";
import { useState,useMemo } from "react";
import { PrimeMover } from "../utils/helper";

const Demo = () => {
    const [text, setText] = useState(0);

    const prime = useMemo(() => PrimeMover(Number(text)),[text]);

    const [isDarkTheme, setIsDarkTheme] = useState(false);

    return (
        <div
            className={
                "p-2 m-2 w-96 border border-black " +
                (isDarkTheme ? "bg-gray-900 text-white" : "")
            }
        >
            <button
                className="m-5 p-2 bg-green-100 text-black rounded"
                onClick={() => setIsDarkTheme(!isDarkTheme)}
            >
                Toggle
            </button>

            <div>
                <input
                    className="w-72 border border-black px-2 text-black"
                    type="number"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </div>

            <div>
                <h1 className="font-bold text-2xl">
                    nth Prime: {prime()}
                </h1>
            </div>
        </div>
    );
};

export default Demo;