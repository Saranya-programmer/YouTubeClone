import { useDispatch ,useSelector} from "react-redux";
import React, { useEffect } from "react";
import { toggleMenu } from "../utils/appSlice";
import { useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";

const Head = () => {

    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions,setSuggestions]=useState([]);
    const [showSuggestions,setShowSuggestions]=useState(false);

    const searchCache=useSelector((store)=>store.search);
    // 

    // searchCache:{
    //     "iphone":["iphone11","iphone14"]
    // }

    // searchQuery="iphone"

    useEffect(() => {
        const timer = setTimeout(() => 
            {
                if(searchCache[searchQuery])
                {
                     setSuggestions(searchCache[searchQuery]);
                }
                else
                {
                      getSearchSuggestions();
                }
            }, 200);

        return () => {
            clearTimeout(timer);
        };
    }, [searchQuery]);
    // console.log(searchQuery);

    const dispatch = useDispatch();
    const toggleMenuHandler = () => {
        dispatch(toggleMenu());
    };

    const getSearchSuggestions = async () => {
        try {
            const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
            const json = await data.json();
            console.log(json[1]);
            setSuggestions(json[1]);
            dispatch(cacheResults({
                [searchQuery]:json[1],
            }));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="grid grid-flow-col p-5 m-2 shadow-lg">
            <div className="flex col-span-1 ">
                <img onClick={toggleMenuHandler} className="h-8 cursor-pointer" alt="menu" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcGRmZfNOU2bsD5XXCIUNpb_aBlQFEK5QItOvN8vM7GA&s=10" />
                <a href="/">
                    <img className="h-8 mx-2" alt="youtube-logo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/3840px-YouTube_Logo_2017.svg.png" />
                </a>
            </div>

            <div className="col-span-10 px-10">
                <input className="w-1/2 border border-gray-400 rounded-l-full p-2" 
                type="text" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={()=>setShowSuggestions(true)} 
                onBlur={()=>setShowSuggestions(false)}/>
                <button className="border border-gray-400 rounded-r-full px-5 py-2 bg-gray-100">🔍</button>
            </div>

           { showSuggestions && (<div className="fixed bg-white py-2 px-2 w-[37rem] shadow-lg rounded-lg border border-gray-100">

            </div>)}

            <div className="col-span-1">
                <img className="h-8" alt="user" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2XHmxROgOWcYHKaEW2-hBs09sUbpH-9kZarUft67BeA&s=10" />
            </div>
        </div>
    );
};
export default Head;