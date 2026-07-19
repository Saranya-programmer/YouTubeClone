import React, { useEffect, useState } from "react";
import CommentMessage from "./CommentMessage";
import { addMessage } from "../utils/chatSlice";
import { useDispatch, useSelector } from "react-redux";
import { generateRandomName, makeRandomMessage } from "../utils/helper";
import { LIVE_CHAT_COUNT } from "../utils/constants";

const LiveChat = () => {
    const dispatch = useDispatch();

    const chatMessages = useSelector((store) => store.chat.messages);

    const [liveMessage, setLiveMessage] = useState();

    useEffect(() => {
        const i = setInterval(() => {
            //api polling
            console.log("API Polling");
            dispatch(addMessage({
                name: generateRandomName(),
                message: makeRandomMessage(LIVE_CHAT_COUNT) + "🚀",
            }));
        }, 10000);
        return () => clearInterval(i);
    }, []);



    return (
        <>
            <div className="ml-2 p-2 border border-black w-full h-[500px] rounded-lg bg-slate-100 overflow-y-scroll flex flex-col-reverse">
                <div>
                    {
                        chatMessages.map((c, i) => (
                            <CommentMessage key={i} name={c.name} message={c.message} />
                        ))
                    }

                    {/* <CommentMessage name="saranya" message="hi guys welcome"/> */}
                </div>
            </div>
            <form 
            className="w-full p-2 ml-2 border border-black"
            onSubmit={(e)=>{
                e.preventDefault();
                console.log("ON Form Submit",liveMessage);
                dispatch(addMessage({
                    name:"saru",
                    message:liveMessage,
                }));
                setLiveMessage("");

            }}>
                <input className="w-96" type="text" value={liveMessage}
                    onChange={
                        (e) => setLiveMessage(e.target.value)} />
                <button className="px-2 mx-2 bg-green-100">Send</button>
            </form>
        </>
    );
};
export default LiveChat;