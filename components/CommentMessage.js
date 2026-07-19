import React from "react";

const CommentMessage=({name,message})=>{
    return(
        <div classname="flex shadow-sm">
            <img 
            className="h-8" 
            alt="user"
             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2XHmxROgOWcYHKaEW2-hBs09sUbpH-9kZarUft67BeA&s=10" />
             <span className="px-2 font-bold">{name}</span>
             <span>{message}</span>
        </div>
    );
};


export default CommentMessage;