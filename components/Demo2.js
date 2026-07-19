import React from "react";

const Demo2 = () => {
    const[Y,setY]=useState(0);
    let x = 1;

    const ref=useRef(0);
    console.log("Rednering");

    return (
        <div>
            <div>
                <button
                    className="bg-green-100 p-2 m-4">
                    onClick={() => {
                        x = x + 1;
                        console.log(x);
                    }}
                    Increase x
                </button>
                <span className="font-bold text-xl">Let ={x}</span>
            </div>
            <div>
                <button
                    className="bg-green-100 p-2 m-4">
                    onClick={() => {
                        setY(y+1)
                    }}
                    Increase Y
                </button>
                <span className="font-bold text-xl">State={x}</span>
            </div>
            <div>
                <button
                    className="bg-green-100 p-2 m-4">
                    onClick={() => {
                        ref.current=ref.current+1;
                    }}
                    Increase Ref
                </button>
                <span className="font-bold text-xl">Ref={ref.current}</span>
            </div>
        </div>
    );
};   

export default Demo2;                                       