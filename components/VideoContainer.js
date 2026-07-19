import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import React from "react";
import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import {Link} from "react-router-dom";
import {AddVideoCard} from "./VideoCard";
const VideoContainer = () => {
    const [videos, setVideos] = useState([]);
    useEffect(() => {
        getVideos();
    }, []);

    const getVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEOS_API);
        const json = await data.json();
        // console.log(json.items);
        setVideos(json.items);
    }

    if (videos.length === 0) return <h1>Loading...</h1>;

    return (
        <div className="flex flex-wrap">
            {videos[0] && <AddVideoCard info={videos[0]}/>}
            {videos.map((video)=><Link key={video.id}  to={"/watch?v="+video.id}><VideoCard info={video} /></Link>)}
            
        </div>
    );
};
export default VideoContainer;